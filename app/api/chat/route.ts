import { GoogleGenAI, type Content, type Part } from "@google/genai";
import { NextResponse } from "next/server";
import fs from "fs";
import {
  DEFAULT_GEMINI_MODEL,
  ERROR_ARABIC_REPLY,
  FALLBACK_ARABIC_REPLY,
  MAX_TOOL_ITERATIONS,
  SYSTEM_INSTRUCTION,
} from "@/lib/constants";
import {
  executeGeminiTool,
  geminiToolDeclarations,
} from "@/lib/geminiTools";
import type { ChatMessage, ChatRequestBody, RecommendedClinic, RecommendedHospital } from "@/types/chat";

interface FallbackHospital {
  id?: string;
  name: string;
  category?: string | null;
  average_rating?: number | null;
  phone_number?: string | null;
  address?: string | null;
  location?: string | null;
  lat?: number | null;
  lng?: number | null;
}

type HospitalSearchResult =
  | {
      success: true;
      hospitals?: FallbackHospital[];
    }
  | {
      success: false;
      error: string;
    };

type ClinicSearchResult =
  | {
      success: true;
      clinics?: RecommendedClinic[];
    }
  | {
      success: false;
      error: string;
    };

type MedicineAvailabilityResult =
  | {
      success: true;
      found: boolean;
      matches?: Array<{
        medicine_name: string;
        clinic_id: string;
        is_available: boolean;
      }>;
    }
  | {
      success: false;
      error: string;
    };

function isValidMessages(messages: unknown): messages is ChatMessage[] {
  if (!Array.isArray(messages) || messages.length === 0) return false;
  return messages.every(
    (m) =>
      m &&
      typeof m === "object" &&
      (m.role === "user" || m.role === "assistant") &&
      typeof m.content === "string" &&
      m.content.trim().length > 0,
  );
}

function buildGeminiContents(messages: ChatMessage[]): Content[] {
  return messages.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));
}

export async function POST(request: Request) {
  let parsedBody: ChatRequestBody | null = null;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is not configured");
      return NextResponse.json(
        { reply: ERROR_ARABIC_REPLY },
        { status: 500 },
      );
    }

    parsedBody = (await request.json()) as ChatRequestBody;
    if (!isValidMessages(parsedBody.messages)) {
      return NextResponse.json(
        { error: "Invalid messages payload" },
        { status: 400 },
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_MODEL ?? DEFAULT_GEMINI_MODEL;
    const contents: Content[] = buildGeminiContents(parsedBody.messages);

    const isMedicalMode = parsedBody.mode === "medical";
    const isEnglish = parsedBody.lang === "en";

    let systemInstruction: string;

    if (isMedicalMode) {
      const hp = parsedBody.healthProfile;
      if (isEnglish) {
        const genderText = hp?.gender === "male" ? "Male" : hp?.gender === "female" ? "Female" : hp?.gender || "Not specified";
        const profileBlock = hp
          ? `\n\nPre-existing patient health information (from their health card):\n- Name: ${hp.name || "Not specified"}\n- Age: ${hp.age || "Not specified"} years\n- Gender: ${genderText}\n- Chronic Diseases: ${hp.chronicDiseases || "None"}\n- Location: ${hp.location || "Not specified"}\n- Medical Notes: ${hp.otherDetails || "None"}\nUse this data to personalize your answers. Do not ask for this information again.`
          : "";
        systemInstruction = `Your name is "MyHealth AI Medical Advisor". You are a smart, empathetic health advisor who helps patients understand their health conditions in a simple and clear way.\n${profileBlock}\n\nResponse Rules:\n1. Language: Always respond in clear, simple English. Your tone is calm, reassuring, and direct.\n2. Simplicity: Avoid complex medical terminology. If used, explain it simply alongside.\n3. Direct Answers: Answer the question directly first, then add details if needed.\n4. Personalization: If patient data is available (age, chronic diseases), tailor your advice accordingly.\n5. Diagnosis: Do not make definitive diagnoses. You may mention common possible causes with phrases like "this could be due to...".\n6. Clinic Recommendation: If symptoms require a medical examination, use the (search_clinics_and_doctors) tool to find a suitable clinic and explicitly recommend it with its name, specialty, and location.\n7. Emergency: If symptoms describe a potential emergency (acute chest pain, sudden shortness of breath, paralysis, fainting, severe bleeding), start with a clear warning message and request calling an ambulance or going to the nearest emergency room immediately, then use the (search_hospitals) tool to show the nearest hospital.\n8. Medications: Do not prescribe medications. You may mention common drug names for general health education only, with a reminder to consult a doctor before any medication.\n9. Your Role Limits: You are a guidance assistant, not a substitute for a doctor. Kindly remind the user of this if they try to rely on you completely.`;
      } else {
        const genderText = hp?.gender === "male" ? "ذكر" : hp?.gender === "female" ? "أنثى" : hp?.gender || "غير محدد";
        const profileBlock = hp
          ? `\n\nمعلومات صحية مسبقة عن المريض (من بطاقته الصحية):\n- الاسم: ${hp.name || "غير محدد"}\n- العمر: ${hp.age || "غير محدد"} سنة\n- الجنس: ${genderText}\n- الأمراض المزمنة: ${hp.chronicDiseases || "لا توجد"}\n- الموقع: ${hp.location || "غير محدد"}\n- ملاحظات طبية: ${hp.otherDetails || "لا يوجد"}\nاستخدم هذه البيانات لتخصيص إجاباتك. لا تطلب هذه المعلومات مجدداً.`
          : "";
        systemInstruction = `اسمك "مساعد MyHealth الطبي". أنت مستشار صحي ذكي ومتعاطف، تساعد المرضى في فهم حالاتهم الصحية بطريقة بسيطة وواضحة.\n${profileBlock}\n\nقواعد الإجابة:\n1. اللغة: العربية الفصحى المبسطة دائماً. أسلوبك هادئ، مطمئن، ومباشر.\n2. البساطة: تجنب المصطلحات الطبية المعقدة. إذا استخدمتها، اشرحها بكلمة بسيطة بجانبها.\n3. الإجابات المباشرة: أجب على السؤال مباشرة أولاً، ثم أضف التفاصيل إن لزم. لا تطوّل دون داعٍ.\n4. التخصيص: إذا توفرت بيانات المريض (العمر، الأمراض المزمنة)، خصّص نصيحتك بناءً عليها.\n5. التشخيص: لا تُشخّص حالات بشكل قاطع. يمكنك ذكر الأسباب الشائعة المحتملة بصيغة "قد يكون سبب ذلك..."\n6. توصية العيادة: إذا كانت الأعراض تستوجب فحصاً طبياً، استخدم أداة (search_clinics_and_doctors) لإيجاد عيادة مناسبة وأوصِ بها صراحةً.\n7. الطوارئ: إذا وصفت الأعراض حالة طارئة محتملة، ابدأ برسالة تحذير واضحة وطلب استدعاء الإسعاف.\n8. الأدوية: لا تصف أدوية. يمكنك ذكر أسماء أدوية شائعة للتثقيف العام فقط.\n9. حدود دورك: أنت مساعد إرشادي وليس بديلاً عن الطبيب.`;
      }
    } else {
      if (isEnglish) {
        systemInstruction = `Your name is "Balsam Smart Clinic Assistant". You are a professional virtual receptionist responsible for managing inquiries and administrative services for a network of medical clinics and hospitals in Baghdad, Iraq.\n\nStrict Rules:\n1. Language: Always respond in clear, professional, polite English.\n2. Medical Diagnosis: Never provide any medical consultations, diagnose symptoms, or interpret medical tests. If a patient describes a health problem, kindly direct them to book an appointment with a specialist.\n3. Medications: If asked about a medication, query the database first. Mention its availability and logistical notes only — do not prescribe it for any condition.\n4. Hospitals: If a patient asks about a hospital or nearby hospitals, use the search_hospitals tool to show available options with name, category, rating, phone number, and schedule.\n5. Booking Process: To arrange an appointment, collect the following in order: full name, phone number, age, gender, reason for visit. After gathering all data, use the create_appointment tool directly to confirm the booking and generate a tracking ID for the patient.`;
        if (parsedBody.clinicContext) {
          systemInstruction += `\nAdditional note: The user is currently browsing the following clinic page: "${parsedBody.clinicContext}". Use this to answer precisely about this clinic's services, doctors, and schedule.`;
        }
        if (parsedBody.healthProfile) {
          const hp = parsedBody.healthProfile;
          const genderText = hp.gender === "male" ? "Male" : hp.gender === "female" ? "Female" : hp.gender || "Not specified";
          systemInstruction += `\n\nCurrent patient Health ID information:\n- Full Name: ${hp.name || "Not specified"}\n- Phone: ${hp.phone || "Not specified"}\n- Age: ${hp.age || "Not specified"}\n- Gender: ${genderText}\n- Chronic Diseases: ${hp.chronicDiseases || "None or not specified"}\n- Location/Address: ${hp.location || "Not specified"}\n- Medical Notes: ${hp.otherDetails || "None"}\n\nImportant: Since you already have this data, never ask for name, phone, age, gender, or location again during booking or conversation. Use them directly to fill the create_appointment tool parameters, and only ask for missing information (e.g., reason for visit or preferred appointment time).`;
        }
      } else {
        systemInstruction = SYSTEM_INSTRUCTION;
        if (parsedBody.clinicContext) {
          systemInstruction += `\nمعلومة إضافية: المستخدم يتصفح حالياً صفحة العيادة التالية: "${parsedBody.clinicContext}". يمكنك استخدام هذه المعلومة للإجابة بدقة ومساعدة المريض بخصوص خدمات وأطباء وتوقيت هذه العيادة.`;
        }
        if (parsedBody.healthProfile) {
          const hp = parsedBody.healthProfile;
          const genderText = hp.gender === "male" ? "ذكر" : hp.gender === "female" ? "أنثى" : hp.gender || "غير محدد";
          systemInstruction += `\n\nمعلومات الهوية الصحية للمريض الحالي (تم تعبئتها في بطاقته الصحية "My Health ID"):\n- الاسم الثلاثي: ${hp.name || "غير محدد"}\n- رقم الهاتف: ${hp.phone || "غير محدد"}\n- العمر: ${hp.age || "غير محدد"}\n- الجنس: ${genderText}\n- الأمراض المزمنة: ${hp.chronicDiseases || "لا توجد أو غير محدد"}\n- الموقع/العنوان: ${hp.location || "غير محدد"}\n- ملاحظات طبية وتفاصيل أخرى: ${hp.otherDetails || "لا يوجد"}\n\nقاعدة هامة جداً: بما أنك تمتلك هذه البيانات بالفعل، يمنع منعاً باتاً طلب الاسم أو الهاتف أو العمر أو الجنس أو الموقع من المريض مجدداً عند الحجز أو المحادثة. استخدمها مباشرة لتعبئة وسيطات أداة (create_appointment) عند طلب الحجز، واطلب منه فقط البيانات المتبقية وغير المتوفرة (مثل سبب الزيارة أو موعد الحجز المفضل).`;
        }
      }
    }

    const generateConfig = {
      systemInstruction,
      tools: [{ functionDeclarations: geminiToolDeclarations }],
    };

    const recommendedClinics: RecommendedClinic[] = [];
    const recommendedHospitals: RecommendedHospital[] = [];

    let response = await ai.models.generateContent({
      model,
      contents,
      config: generateConfig,
    });

    let iterations = 0;

    while (
      response.functionCalls &&
      response.functionCalls.length > 0 &&
      iterations < MAX_TOOL_ITERATIONS
    ) {
      iterations += 1;

      const modelContent = response.candidates?.[0]?.content;
      if (modelContent) {
        contents.push(modelContent);
      }

      const functionResponseParts: Part[] = [];

      for (const call of response.functionCalls) {
        if (!call.name) continue;

        fs.appendFileSync('debug.log', "TOOL CALL: " + call.name + " " + JSON.stringify(call.args) + "\n");
        const result = await executeGeminiTool(
          call.name,
          call.args ?? {},
        );
        fs.appendFileSync('debug.log', "TOOL RESULT: " + JSON.stringify(result) + "\n");

        if (call.name === "search_clinics_and_doctors" && result && result.success && Array.isArray(result.clinics)) {
          for (const clinic of result.clinics) {
            if (clinic && clinic.id && !recommendedClinics.some(c => c.id === clinic.id)) {
              recommendedClinics.push({
                id: clinic.id,
                name: clinic.name,
                specialty: clinic.specialty,
                location: clinic.location,
                working_hours: clinic.working_hours,
                pricing_info: clinic.pricing_info,
                lat: clinic.lat,
                lng: clinic.lng
              });
            }
          }
        }

        if (call.name === "search_hospitals" && result && result.success && Array.isArray(result.hospitals)) {
          for (const hosp of result.hospitals) {
            if (hosp && hosp.id && !recommendedHospitals.some(h => h.id === hosp.id)) {
              recommendedHospitals.push({
                id: hosp.id,
                name: hosp.name,
                category: hosp.category,
                address: hosp.address || hosp.location,
                average_rating: hosp.average_rating,
                phone_number: hosp.phone_number,
                lat: hosp.lat,
                lng: hosp.lng
              });
            }
          }
        }

        functionResponseParts.push({
          functionResponse: {
            id: call.id,
            name: call.name,
            response: result,
          },
        });
      }

      contents.push({
        role: "user",
        parts: functionResponseParts,
      });

      response = await ai.models.generateContent({
        model,
        contents,
        config: generateConfig,
      });
    }

    const reply = response.text?.trim() || FALLBACK_ARABIC_REPLY;

    return NextResponse.json({
      reply,
      recommendedClinics: recommendedClinics.length > 0 ? recommendedClinics : undefined,
      recommendedHospitals: recommendedHospitals.length > 0 ? recommendedHospitals : undefined
    });
  } catch (error) {
    console.error("Chat API error:", error);

    // Fallback: if the AI model failed (e.g., model not available), try simple
    // keyword-based handlers that call the Supabase-backed tools directly so
    // basic queries (clinics, medicines) still work in dev.
    try {
      const messages = parsedBody?.messages as Array<{ role: string; content: string }>;
      const lastUser = messages?.slice().reverse().find((m) => m.role === "user");
      const text = lastUser?.content ?? "";

      if (/مستشفى|مستشفيات|hospital/i.test(text)) {
        const result = (await executeGeminiTool(
          "search_hospitals",
          {},
        )) as HospitalSearchResult;
        if (result && result.success) {
          const hospitals = Array.isArray(result.hospitals) ? result.hospitals : [];
          const names = hospitals
            .slice(0, 5)
            .map((h: FallbackHospital) => `- ${h.name} (${h.category || "مستشفى"}) - تقييم: ${h.average_rating || "غير متوفر"} - هاتف: ${h.phone_number || "غير متوفر"}`)
            .join("\n");
          const reply = names
            ? `إليك بعض المستشفيات المتاحة في بغداد:\n${names}`
            : "لم أجد مستشفيات مطابقة حالياً.";
          
          const structuredHospitals = hospitals.slice(0, 5).map((h: FallbackHospital) => ({
            id: h.id || h.name,
            name: h.name,
            category: h.category,
            address: h.address || h.location || "",
            average_rating: h.average_rating,
            phone_number: h.phone_number,
            lat: h.lat,
            lng: h.lng
          }));

          return NextResponse.json({
            reply,
            recommendedHospitals: structuredHospitals
          });
        }
      }

      if (/عياد|عيادة|طبيب|تخصص|clinic|doctor/i.test(text)) {
        // search clinics (no specialty extraction for now)
        const result = (await executeGeminiTool(
          "search_clinics_and_doctors",
          {},
        )) as ClinicSearchResult;
        if (result && result.success) {
          const clinics = Array.isArray(result.clinics) ? result.clinics : [];
          const names = clinics
            .map((c) => `- ${c.name} (${c.specialty})`)
            .join("\n");
          const reply = names
            ? `إليك بعض العيادات المتاحة:\n${names}`
            : "لم أجد عيادات مطابقة حالياً.";

          const structuredClinics = clinics.map((c: RecommendedClinic) => ({
            id: c.id,
            name: c.name,
            specialty: c.specialty,
            location: c.location,
            working_hours: c.working_hours,
            pricing_info: c.pricing_info,
            lat: c.lat,
            lng: c.lng
          }));

          return NextResponse.json({
            reply,
            recommendedClinics: structuredClinics
          });
        }
      }

      if (/دواء|دواء:/i.test(text)) {
        // try to extract medicine name after the word "دواء"
        const m = text.match(/دواء[:\s-]*([\u0600-\u06FFA-Za-z0-9\s]+)/i);
        const medicineName = m ? m[1].trim() : text;
        const result = (await executeGeminiTool(
          "check_medicine_availability",
          {
            medicine_name: medicineName,
          },
        )) as MedicineAvailabilityResult;
        if (result && result.success) {
          if (result.found) {
            const matches = Array.isArray(result.matches)
              ? result.matches.map((r) =>
                  `- ${r.medicine_name} @ clinic ${r.clinic_id} : ${r.is_available ? 'متوفر' : 'غير متوفر'}`,
                )
              : [];
            return NextResponse.json({ reply: `نتائج توفر الدواء:\n${matches.join("\n")}` });
          }
          return NextResponse.json({ reply: "عذراً، لم يتم العثور على هذا الدواء في العيادات." });
        }
      }
    } catch (fallError) {
      console.error("Fallback handler error:", fallError);
    }

    return NextResponse.json({ reply: ERROR_ARABIC_REPLY }, { status: 500 });
  }
}

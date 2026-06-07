import { config } from "dotenv";
config({ path: ".env.local" });
import { executeGeminiTool } from "./lib/geminiTools";

async function run() {
  const res = await executeGeminiTool("create_appointment", {
    patient_data: {
      patient_name: "Ahmed",
      phone: "123",
      age: 30,
      gender: "Male",
      reason: "Pain",
      clinic_id: "some-invalid-uuid",
    },
  });
  console.log("Result 1:", res);

  const res2 = await executeGeminiTool("create_appointment", {
    patient_data: {
      patient_name: "Ahmed",
      phone: "123",
      age: 30,
      gender: "Male",
      reason: "Pain",
    },
  });
  console.log("Result 2:", res2);
}

run().catch(console.error);

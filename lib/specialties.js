import { specialties as staticSpecialties } from "@/data/specialties";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

async function requestApi(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Specialties API failed: ${response.status}`);
  }

  const result = await response.json();
  return result?.data ?? result;
}

export async function getSpecialties() {
  try {
    const data = await requestApi("/api/specialties");

    if (Array.isArray(data) && data.length > 0) {
      return data.filter((item) => item.isActive !== false);
    }
  } catch (error) {
    console.warn("Using static specialties:", error.message);
  }

  return staticSpecialties.filter((item) => item.isActive !== false);
}

export async function getSpecialtyById(id) {
  try {
    const data = await requestApi(
      `/api/specialties/${encodeURIComponent(id)}`
    );

    if (data && !Array.isArray(data)) {
      return data.isActive === false ? null : data;
    }
  } catch (error) {
    console.warn("Using static specialty:", error.message);
  }

  return (
    staticSpecialties.find(
      (item) => String(item.id) === String(id) && item.isActive !== false
    ) || null
  );
}
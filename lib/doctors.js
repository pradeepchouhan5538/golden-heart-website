
import { doctors as staticDoctors } from "@/data/doctors";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "";

async function fetchApi(endpoint) {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const result = await response.json();

  // Supports both { data: [] } and direct array responses
  return Array.isArray(result) ? result : result?.data;
}

// ALL DOCTORS
export async function getDoctors() {
  try {
    const apiDoctors = await fetchApi("/api/doctors");

    if (Array.isArray(apiDoctors) && apiDoctors.length > 0) {
      return apiDoctors;
    }
  } catch (error) {
    console.warn("Doctors API unavailable. Using static data.", error);
  }

  return staticDoctors.filter((doctor) => doctor.isActive !== false);
}

// SINGLE DOCTOR BY SLUG
export async function getDoctorBySlug(slug) {
  try {
    const apiDoctor = await fetchApi(
      `/api/doctors/${encodeURIComponent(slug)}`
    );

    if (apiDoctor && !Array.isArray(apiDoctor)) {
      return apiDoctor;
    }
  } catch (error) {
    console.warn("Doctor profile API unavailable. Using static data.", error);
  }

  return staticDoctors.find(
    (doctor) => doctor.slug === slug && doctor.isActive !== false
  ) || null;
}

// RELATED DOCTORS
export async function getRelatedDoctors(doctor) {
  if (!doctor) return [];

  try {
    const apiDoctors = await fetchApi(
      `/api/doctors/${encodeURIComponent(doctor.slug)}/related`
    );

    if (Array.isArray(apiDoctors)) {
      return apiDoctors.filter(
        (item) => item.slug !== doctor.slug
      );
    }
  } catch (error) {
    console.warn("Related doctors API unavailable. Using static data.", error);
  }

  return staticDoctors.filter(
    (item) =>
      item.slug !== doctor.slug &&
      item.isActive !== false &&
      item.specialtyId === doctor.specialtyId
  );
}

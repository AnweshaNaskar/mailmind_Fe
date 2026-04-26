// add inside emailService.js OR create digestService.js

import { apiGet } from "./api";

export async function getDigest() {
  return apiGet("/digest/daily");
}
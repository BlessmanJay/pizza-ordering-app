const API_KEY = "d964c75105ef4990b9b8a5e9be7a9e25";

export async function getAddress({ latitude, longitude }) {
  const res = await fetch(
    `https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&apiKey=${API_KEY}`,
  );
  if (!res.ok) throw Error("Failed getting address");
  9;
  const data = await res.json();
  return data;
}

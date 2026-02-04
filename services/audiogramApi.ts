export const saveAudiogram = async (token: string, data: any) => {
  const res = await fetch("http://localhost:5000/api/audiograms", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to save audiogram");
  }

  return res.json();
};

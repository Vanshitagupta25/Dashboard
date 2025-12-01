export const fetchEmployees = async () => {
  try {
    const response = await fetch("/data.json");

    if (!response.ok) {
      console.error("HTTP Error:", response.status);
      return [];
    }
    const data = await response.json();
    console.log("Loaded JSON:", data);

    return data.employees || [];  
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
};

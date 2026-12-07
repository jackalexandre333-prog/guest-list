const API_URL = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2609";

export async function fetchGuests() {
  const response = await fetch(`${API_URL}/guests`);

  console.log("Response status:", response.status);

  if (!response.ok) {
    throw new Error("Failed to fetch guests");
  }

  const result = await response.json();

  console.log("API result:", result);

  return result.data;
}

export async function fetchGuest(id) {
  const response = await fetch(`${API_URL}/guests/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch guest details");
  }

  const result = await response.json();

  return result.data;
}

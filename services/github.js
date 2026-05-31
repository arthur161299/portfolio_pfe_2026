import axios from "axios";

export async function getRepos() {
  try {
    const response = await axios.get(
      "https://api.github.com/users/SEU_USUARIO/repos"
    );

    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
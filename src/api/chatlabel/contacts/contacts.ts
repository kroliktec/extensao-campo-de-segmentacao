import { config } from "../config/chatlabel.config";
import { Attribute } from "../types/user-attributes.type";

const BASE_URL = config.baseUrl;

/**
 * Get attributes from a contact
 * @param contactId - The contact ID
 * @param accessToken - The access token for authentication
 * @returns Promise with the contact attributes
 */
export async function getContactAttributes(
  contactId: string,
  accessToken: string,
): Promise<Attribute[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/contacts/${contactId}/get-attributes`,
      {
        method: "GET",
        headers: {
          "access-token": accessToken,
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error(
        `Failed to get contact attributes: ${response.statusText}`,
      );
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error getting contact attributes:", error);
    throw error;
  }
}

/**
 * Set attributes for a contact
 * @param contactId - The contact ID
 * @param attributes - Array of attributes to set
 * @param accessToken - The access token for authentication
 * @returns Promise with the response from the API
 */
export async function setContactAttributes(
  contactId: string,
  attributes: Attribute[],
  accessToken: string,
): Promise<void> {
  try {
    const response = await fetch(
      `${BASE_URL}/contacts/${contactId}/set-attributes`,
      {
        method: "POST",
        headers: {
          "access-token": accessToken,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(attributes),
      },
    );

    if (!response.ok) {
      throw new Error(
        `Failed to set contact attributes: ${response.statusText}`,
      );
    }

    const data = await response.json();
    console.log({ data });

    return data;
  } catch (error) {
    console.error("Error setting contact attributes:", error);
    throw error;
  }
}

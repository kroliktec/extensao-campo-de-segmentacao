import { apiFetch } from "../../../utils/fetch/client";
import { config } from "../config/chatlabel.config";
import { Attribute } from "../types/user-attributes.type";

export async function getUserAttributeByKey(
  key: string,
  userId: string,
  channelId: string
) {
  const url = `${config.baseUrl}/users/${userId}/attributes/${key}`;
  const headers = { "access-token": channelId };
  try {
    const data = (await apiFetch(url, { headers })) as Attribute;
    return data;
  } catch (error) {
    console.error(error);
    return;
  }
}

export async function setUserAttribute(
  userId: string,
  channelId: string,
  attribute: Attribute
) {
  const url = `${config.baseUrl}/users/${userId}/attributes/`;
  const headers = { "access-token": channelId };
  const body = JSON.stringify([attribute]);
  try {
    const data = await apiFetch(url, { method: "POST", headers, body });
    return data;
  } catch (error) {
    console.error(error);
    return;
  }
}

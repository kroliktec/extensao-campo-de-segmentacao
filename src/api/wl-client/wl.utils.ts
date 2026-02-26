export async function getUserInfoWlClient() {
  return window.WlExtension!.getInfoUser();
}

export async function getChannelsWlClient() {
  return window.WlExtension!.getInfoChannels();
}

export function openPage(url: string) {
  return window.WlExtension!.openPage({ url });
}

export function confirmDialogWlClient(params: {
  title: string;
  text: string;
  callback: (confirm: boolean) => void;
}) {
  return window.WlExtension!.confirmDialog({ ...params });
}

export async function getDefaultContactImageUrl(linkImage: string) {
  const defaultImageUrl =
    "https://axy7gbdyolcg.compat.objectstorage.eu-frankfurt-1.oraclecloud.com/media01/avatar-default-icon.png";
  try {
    const response = await fetch(linkImage);
    if (response.status !== 200) return defaultImageUrl;
    return linkImage;
  } catch (e) {
    console.error("imagem contato não encontrada", e);
    return defaultImageUrl;
  }
}

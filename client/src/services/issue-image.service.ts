
import { apiRequest, parseApiResponse } from "./api";

export type UploadedIssueImage = {
  image_url: string;
  public_id: string;
};

export type UploadIssueImagesResponse = {
  success: boolean;
  message: string;
  data: UploadedIssueImage[];
};

export const uploadIssueImages = async (
  issueId: string,
  images: File[]
): Promise<UploadIssueImagesResponse> => {
  const formData = new FormData();

  images.forEach((image) => {
    formData.append("images", image);
  });

  const response = await apiRequest(
    `issues/${issueId}/images`,
    {
      method: "POST",
      body: formData,
    }
  );

  return parseApiResponse<UploadIssueImagesResponse>(response);
};

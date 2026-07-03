const CLOUD_NAME = "szgvwvyi";
const UPLOAD_PRESET = "dtube_upload";

export const uploadImage = async (file) => {
    const data = new FormData();

    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
            method: "POST",
            body: data,
        }
    );

    const result = await response.json();

    return result.secure_url;
};

export const uploadVideo = async (file) => {
    const data = new FormData();

    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`,
        {
            method: "POST",
            body: data,
        }
    );

    const result = await response.json();

    return result.secure_url;
};
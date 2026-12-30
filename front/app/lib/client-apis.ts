
export async function uploadFile(
    url: string,
    file: File
): Promise<void> {
    const response = await fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": file.type,
        },
        body: file,
    });

    if (!response.ok) {
        throw new Error(`Upload failed: ${response.status}`);
    }
    console.log(response.status)
}
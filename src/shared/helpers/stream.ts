export const processStream = async (stream: ReadableStream) => {
  const reader = stream.getReader();
  let responseText = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    responseText += new TextDecoder().decode(value);
  }
  return responseText;
};

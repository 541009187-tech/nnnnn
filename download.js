export async function onRequestGet() {
  // ==========【后续你改下载文件，只改这里两行】==========
  const TARGET_FILE_URL = "https://github.com/541009187-tech/zm/raw/main/test.txt";
  const SAVE_AS_NAME = "测试文件.txt";
  // ======================================================

  const fileResp = await fetch(TARGET_FILE_URL);
  if (!fileResp.ok) return new Response("文件不存在", {status:404});

  return new Response(fileResp.body, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${SAVE_AS_NAME}"`
    }
  })
}

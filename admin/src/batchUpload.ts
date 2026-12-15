import { adminApi, errorMessage } from "./api";

export interface BatchUploadResult {
  saved: number;
  failures: string[];
}

export function titleFromFilename(filename: string) {
  return filename.replace(/\.[^.]+$/, "").trim() || "未命名图片";
}

export async function uploadBatch(
  files: File[],
  save: (file: File, url: string, index: number) => Promise<void>,
  onProgress: (completed: number, total: number) => void,
): Promise<BatchUploadResult> {
  const result: BatchUploadResult = { saved: 0, failures: [] };
  onProgress(0, files.length);

  for (const [index, file] of files.entries()) {
    try {
      const uploaded = await adminApi.upload(file);
      await save(file, uploaded.url, index);
      result.saved += 1;
    } catch (reason) {
      result.failures.push(`${file.name}：${errorMessage(reason)}`);
    } finally {
      onProgress(index + 1, files.length);
    }
  }

  return result;
}

export function batchFailureMessage(failures: string[]) {
  const details = failures.slice(0, 3).join("；");
  const remaining = failures.length > 3 ? `；另有 ${failures.length - 3} 个文件失败` : "";
  return `${failures.length} 个文件未保存：${details}${remaining}`;
}

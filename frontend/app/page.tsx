"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import Editor from "@monaco-editor/react";
import { Loader2, Upload, AlertCircle } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    const imageFile = acceptedFiles[0];
    if (imageFile) {
      setFile(imageFile);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(imageFile);
      setCode("");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"] },
    maxFiles: 1,
    multiple: false,
    disabled: loading,
  });

  const handleGenerate = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API_URL}/api/generate`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(
          errData.detail || `Request failed: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();

      if (!data.terraform_code) {
        throw new Error("No Terraform code in response");
      }

      setCode(data.terraform_code);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  };

  const clearUpload = () => {
    setFile(null);
    setPreview(null);
    setCode("");
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 px-6 py-4">
        <h1 className="text-xl font-semibold tracking-tight text-white">
          Keys to Imagination
        </h1>
        <p className="mt-0.5 text-sm text-slate-400">
          AI Architecture-to-IaC Generator
        </p>
      </header>

      {/* Main Split Layout */}
      <main className="flex flex-col lg:flex-row lg:h-[calc(100vh-5rem)]">
        {/* Left Panel - Upload */}
        <div className="flex flex-1 flex-col border-b border-slate-800 lg:border-b-0 lg:border-r lg:max-w-[50%]">
          <div className="flex flex-1 flex-col p-6">
            {/* Dropzone */}
            <div
              {...getRootProps()}
              className={`flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-colors ${
                isDragActive
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-700 bg-slate-900/50 hover:border-slate-600 hover:bg-slate-800/50"
              } ${loading ? "pointer-events-none opacity-60" : ""}`}
            >
              <input {...getInputProps()} />
              <Upload className="mb-2 h-10 w-10 text-slate-500" />
              <p className="text-sm text-slate-400">
                {isDragActive
                  ? "Drop the image here..."
                  : "Drag & drop an architecture diagram, or click to select"}
              </p>
            </div>

            {/* Image Preview */}
            {preview && (
              <div className="mt-4 flex flex-col">
                <div className="relative aspect-video overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
                  <img
                    src={preview}
                    alt="Preview"
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">{file?.name}</p>
              </div>
            )}

            {/* Actions */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleGenerate}
                disabled={!file || loading}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    AI Architect is analyzing...
                  </>
                ) : (
                  "Generate Code"
                )}
              </button>
              {file && !loading && (
                <button
                  onClick={clearUpload}
                  className="rounded-lg border border-slate-600 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-900/50 bg-red-950/30 p-3 text-sm text-red-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="flex flex-1 flex-col lg:min-w-0">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/30 px-4 py-2">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Terraform Code
            </span>
          </div>
          <div className="flex-1 min-h-[300px]">
            <Editor
              height="100%"
              defaultLanguage="hcl"
              language="hcl"
              theme="vs-dark"
              value={code || "# Generated Terraform code will appear here"}
              onChange={(value) => setCode(value ?? "")}
              options={{
                readOnly: false,
                minimap: { enabled: false },
                fontSize: 13,
                lineNumbers: "on",
                scrollBeyondLastLine: false,
                wordWrap: "on",
                padding: { top: 16 },
              }}
            />
          </div>
        </div>
      </main>
      
      <footer className="mt-auto border-t border-slate-800/50 py-4 text-center text-xs text-slate-500">
        Architected with ⚡ by <a href="https://github.com/virajshah1104" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-blue-400 transition-colors">Viraj P. Shah</a>
      </footer>
    </div>
  );
}


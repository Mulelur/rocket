"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface Header {
  key: string;
  value: string;
  enabled: boolean;
}

interface HeadersEditorProps {
  headers: Record<string, string>;
  onChange: (headers: Record<string, string>) => void;
}

const COMMON_HEADERS = [
  "Authorization",
  "Content-Type",
  "Accept",
  "User-Agent",
  "Cache-Control",
  "Accept-Encoding",
  "Accept-Language",
  "Connection",
  "Cookie",
  "Host",
  "Origin",
  "Referer",
  "X-Requested-With",
  "X-API-Key",
];

const HeadersEditor: React.FC<HeadersEditorProps> = ({ headers, onChange }) => {
  const [rows, setRows] = useState<Header[]>(() => {
    const initialRows = Object.entries(headers).map(([key, value]) => ({
      key,
      value,
      enabled: true,
    }));

    return initialRows.length
      ? initialRows
      : [{ key: "", value: "", enabled: true }];
  });

  React.useEffect(() => {
    setRows(
      Object.entries(headers).map(([key, value]) => ({
        key,
        value,
        enabled: true,
      })),
    );
  }, [JSON.stringify(headers)]);

  /** initialize rows from props *

  /** push enabled rows back to parent */
  const emitChange = (newRows: Header[]) => {
    const newHeaders: Record<string, string> = {};

    newRows.forEach((row) => {
      if (row.key) {
        newHeaders[row.key] = row.value;
      }
    });

    onChange(newHeaders);
  };

  const updateRow = (index: number, field: keyof Header, value: any) => {
    const newRows = rows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row,
    );

    setRows(newRows);
    emitChange(newRows);
  };

  const removeRow = (index: number) => {
    const newRows = rows.filter((_, i) => i !== index);

    setRows(newRows);
    emitChange(newRows);
  };

  const addRow = () => {
    const newRows = [...rows, { key: "", value: "", enabled: true }];
    setRows(newRows);
  };

  return (
    <div className="flex flex-col space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Request Headers</h3>

        <Button variant="outline" size="sm" onClick={addRow} className="gap-2">
          <Plus size={14} />
          Add
        </Button>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        {/* Table Head */}
        <div className="grid grid-cols-[40px_1fr_1fr_40px] bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
          <div></div>
          <div>Key</div>
          <div>Value</div>
          <div></div>
        </div>

        {rows.map((row, index) => (
          <div
            key={index}
            className="grid gap-2 grid-cols-[40px_1fr_1fr_40px] items-center px-3 py-2 border-t hover:bg-muted/30 transition"
          >
            {/* Enable Checkbox */}
            <Checkbox
              checked={row.enabled}
              onCheckedChange={(checked) =>
                updateRow(index, "enabled", !!checked)
              }
            />

            {/* Header Name */}
            <Input
              list="headers-suggestions"
              value={row.key}
              placeholder="Header name"
              onChange={(e) => updateRow(index, "key", e.target.value)}
            />

            {/* Header Value */}
            <Input
              value={row.value}
              placeholder="Header value"
              onChange={(e) => updateRow(index, "value", e.target.value)}
            />

            {/* Delete */}
            <button
              onClick={() => removeRow(index)}
              className="text-muted-foreground hover:text-red-500"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Header Suggestions */}
      <datalist id="headers-suggestions">
        {COMMON_HEADERS.map((h) => (
          <option key={h} value={h} />
        ))}
      </datalist>
    </div>
  );
};

export default HeadersEditor;

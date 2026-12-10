import React from "react";
import { Folder, Plus, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import type { Editor, JSONContent } from "@/components/kibo-ui/editor";

import {
  EditorProvider,
  EditorBubbleMenu,
  EditorFloatingMenu,
  EditorSelector,
  EditorNodeHeading1,
  EditorNodeHeading2,
  EditorNodeHeading3,
  EditorNodeBulletList,
  EditorNodeOrderedList,
  EditorNodeTaskList,
  EditorNodeQuote,
  EditorNodeCode,
  EditorNodeTable,
  EditorNodeText,
  EditorFormatBold,
  EditorFormatItalic,
  EditorFormatUnderline,
  EditorFormatStrike,
  EditorFormatCode,
  EditorFormatSuperscript,
  EditorFormatSubscript,
  EditorClearFormatting,
  EditorLinkSelector,
  EditorCharacterCount,
} from "@/components/kibo-ui/editor";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import type { Request } from "@/types";

interface FolderPanelProps {
  folder: Request;
  onUpdateFolder: (folder: Request) => void;
  onSelectNode: (node: Request) => void;
  onDeleteNode: (id: string) => void;
}

function defaultDoc(name: string): JSONContent {
  return {
    type: "doc",
    content: [
      {
        type: "heading",
        attrs: { level: 1 },
        content: name ? [{ type: "text", text: name }] : [],
      },
      {
        type: "paragraph",
        content: [{ type: "text", text: "Collection documentation..." }],
      },
    ],
  };
}

/** Descriptions are stored as a JSON string of the Tiptap document. */
function parseDescription(folder: Request): JSONContent {
  if (folder.description) {
    try {
      const parsed = JSON.parse(folder.description);
      if (parsed && parsed.type === "doc") return parsed;
    } catch {
      return {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [{ type: "text", text: folder.description }],
          },
        ],
      };
    }
  }
  return defaultDoc(folder.name);
}

const SAVE_DELAY_MS = 800;

const FolderPanel: React.FC<FolderPanelProps> = ({
  folder,
  onUpdateFolder,
  onSelectNode,
  onDeleteNode,
}) => {
  // Parsed once per folder (the panel is keyed by folder id).
  const [initialContent] = React.useState(() => parseDescription(folder));
  const [saveState, setSaveState] = React.useState<"idle" | "saving" | "saved">(
    "idle",
  );

  const updateNode = useMutation(api.collections.updateNode);
  const createFolder = useMutation(api.collections.createFolder);
  const createRequest = useMutation(api.collections.createRequest);

  const folderId = folder._id as Id<"nodes">;
  const pendingDescription = React.useRef<string | null>(null);
  const saveTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const flushDescription = React.useCallback(async () => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = null;
    const description = pendingDescription.current;
    if (description === null) return;
    pendingDescription.current = null;
    try {
      await updateNode({ id: folderId, description });
      setSaveState("saved");
    } catch (err) {
      console.error("Failed to save folder description:", err);
      setSaveState("idle");
    }
  }, [folderId, updateNode]);

  // Save any pending edits when switching folders / unmounting.
  React.useEffect(() => {
    return () => {
      void flushDescription();
    };
  }, [flushDescription]);

  const handleUpdate = ({ editor }: { editor: Editor }) => {
    pendingDescription.current = JSON.stringify(editor.getJSON());
    setSaveState("saving");
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(
      () => void flushDescription(),
      SAVE_DELAY_MS,
    );
  };

  const handleNameChange = async (name: string) => {
    // Optimistically update local state, then the backend.
    onUpdateFolder({ ...folder, name });
    try {
      await updateNode({ id: folderId, name });
    } catch (err) {
      console.error("Failed to rename folder:", err);
    }
  };

  const handleNewRequest = async () => {
    const newRequest = {
      name: "New Request",
      method: "GET",
      parentId: folderId,
      url: "",
      headers: {},
      body: "",
      timestamp: Date.now(),
    };
    try {
      const id = await createRequest(newRequest);
      onSelectNode({ ...newRequest, _id: id, type: "request" });
    } catch (err) {
      console.error("Failed to create request:", err);
    }
  };

  const handleNewFolder = async () => {
    try {
      const name = "New Folder";
      const id = await createFolder({ name, parentId: folderId });
      onSelectNode({ _id: id, name, type: "folder", parentId: folderId });
    } catch (err) {
      console.error("Failed to create folder:", err);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white h-full min-h-0">
      {/* HEADER */}
      <div className="border-b p-3 sm:p-4 flex items-center gap-3">
        <Folder className="text-blue-600 shrink-0" size={22} />

        <Input
          value={folder.name}
          onChange={(e) => handleNameChange(e.target.value)}
          placeholder="Folder name"
          aria-label="Folder name"
          className="text-lg font-semibold border-none shadow-none focus-visible:ring-0"
        />

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-gray-400 whitespace-nowrap">
            {saveState === "saving"
              ? "Saving..."
              : saveState === "saved"
                ? "Saved"
                : ""}
          </span>
          <Button
            variant="destructive"
            size="sm"
            title="Delete folder and everything in it"
            onClick={() => {
              if (
                window.confirm(
                  `Delete "${folder.name}" and everything inside it?`,
                )
              ) {
                onDeleteNode(folder._id);
              }
            }}
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 sm:p-6 flex-1 overflow-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {/* CREATE REQUEST */}
          <button
            onClick={handleNewRequest}
            className="border rounded-xl p-6 hover:bg-gray-50 flex flex-col items-center gap-3 transition"
          >
            <Plus className="text-blue-600" size={28} />
            <span className="text-sm font-medium">New Request</span>
          </button>

          {/* CREATE FOLDER */}
          <button
            onClick={handleNewFolder}
            className="border rounded-xl p-6 hover:bg-gray-50 flex flex-col items-center gap-3 transition"
          >
            <Folder className="text-yellow-600" size={28} />
            <span className="text-sm font-medium">New Folder</span>
          </button>
        </div>

        {/* INFO */}
        <div className="mt-8 border rounded-lg p-4 bg-gray-50">
          <h3 className="font-medium mb-1">About this folder</h3>
          <p className="text-sm text-gray-600">
            Organize your API requests into folders to keep your workspace clean
            and manageable. You can nest folders and group related endpoints.
          </p>
        </div>
        {/* DOCUMENTATION EDITOR */}
        <div className="flex-1 py-4 overflow-auto">
          <EditorProvider
            className="h-full w-full rounded-lg border bg-background p-4"
            content={initialContent}
            immediatelyRender={false}
            onUpdate={handleUpdate}
            placeholder="Write collection documentation (Markdown supported)..."
          >
            {/* FLOATING MENU */}
            <EditorFloatingMenu>
              <EditorNodeHeading1 hideName />
              <EditorNodeBulletList hideName />
              <EditorNodeQuote hideName />
              <EditorNodeCode hideName />
              <EditorNodeTable hideName />
            </EditorFloatingMenu>

            {/* BUBBLE MENU */}
            <EditorBubbleMenu>
              <EditorSelector title="Text">
                <EditorNodeText />
                <EditorNodeHeading1 />
                <EditorNodeHeading2 />
                <EditorNodeHeading3 />
                <EditorNodeBulletList />
                <EditorNodeOrderedList />
                <EditorNodeTaskList />
                <EditorNodeQuote />
                <EditorNodeCode />
              </EditorSelector>

              <EditorSelector title="Format">
                <EditorFormatBold />
                <EditorFormatItalic />
                <EditorFormatUnderline />
                <EditorFormatStrike />
                <EditorFormatCode />
                <EditorFormatSuperscript />
                <EditorFormatSubscript />
              </EditorSelector>

              <EditorLinkSelector />
              <EditorClearFormatting />
            </EditorBubbleMenu>
            <EditorCharacterCount.Words>Words:</EditorCharacterCount.Words>
          </EditorProvider>
        </div>
      </div>
    </div>
  );
};

export default FolderPanel;

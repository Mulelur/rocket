import React from "react";
import { Folder, Plus, Settings, Trash2 } from "lucide-react";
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
import { handelDeleteNode } from "@/API";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

interface FolderPanelProps {
  folder: any;
  onUpdateRequest: (request: Request) => void;
}

const FolderPanel: React.FC<FolderPanelProps> = ({
  folder,
  onUpdateRequest,
}) => {
  const [content, setContent] = React.useState<JSONContent>(
    (folder && folder.description) || {
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 1 },
          content: [{ type: "text", text: (folder && folder.name) || "" }],
        },
        {
          type: "paragraph",
          content: [{ type: "text", text: "Collection documentation..." }],
        },
      ],
    },
  );

  const deleteNode = useMutation(api.collections.deleteNode);

  const updateRequest = useMutation(api.collections.updateNode);

  const handleUpdate = ({ editor }: { editor: Editor }) => {
    const json = editor.getJSON();
    setContent(json);

    // onUpdateRequest({
    //   ...folder,
    //   description: json,
    // });
  };

  const handleNameChange = async (request: any, name: string) => {
    // Optimistically update local state
    onUpdateRequest({ ...request, name });

    // Then update backend
    await updateRequest({ id: request._id, name });
  };

  return (
    <div className="flex-1 flex flex-col bg-white h-full">
      {/* HEADER */}
      <div className="border-b p-4 flex items-center gap-3">
        <Folder className="text-blue-600" size={22} />

        <Input
          value={(folder && folder.name) || ""}
          onChange={(e) => handleNameChange(folder, e.target.value)}
          className="text-lg font-semibold border-none shadow-none focus-visible:ring-0"
        />

        <div className="ml-auto flex gap-2">
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handelDeleteNode(deleteNode, folder._id)}
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6 flex-1 overflow-auto">
        <div className="grid grid-cols-3 gap-4">
          {/* CREATE REQUEST */}
          <button className="border rounded-xl p-6 hover:bg-gray-50 flex flex-col items-center gap-3 transition">
            <Plus className="text-blue-600" size={28} />
            <span className="text-sm font-medium">New Request</span>
          </button>

          {/* CREATE FOLDER */}
          <button className="border rounded-xl p-6 hover:bg-gray-50 flex flex-col items-center gap-3 transition">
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
            content={content}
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

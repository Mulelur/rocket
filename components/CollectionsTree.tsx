"use client";

import { handelDeleteNode } from "@/API";
import {
  TreeExpander,
  TreeIcon,
  TreeLabel,
  TreeNode,
  TreeNodeContent,
  TreeNodeTrigger,
  TreeProvider,
  TreeView,
} from "@/components/kibo-ui/tree";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from "@/components/ui/context-menu";
import { api } from "@/convex/_generated/api";
import { getMethodColor } from "@/lib/utils";

import { useMutation, useQuery } from "convex/react";

import { Folder, FileCode, Trash2 } from "lucide-react";

export default function CollectionsTree({
  onSelectRequest,
}: {
  onSelectRequest: any;
}) {
  const nodes = useQuery(api.collections.getNodes);
  const tree = nodes ? buildTree(nodes) : [];

  const createFolder = useMutation(api.collections.createFolder);
  const createRequest = useMutation(api.collections.createRequest);
  const deleteNode = useMutation(api.collections.deleteNode);

  const createFolderHandler = async (id?: any) => {
    await createFolder({
      name: "New Folder",
      parentId: id,
    });
  };

  const createFileHandler = async (id: any) => {
    await createRequest({
      name: "New Request",
      method: "GET",
      parentId: id,
      url: "",
      headers: {},
      body: "",
      timestamp: Date.now(),
    });
  };

  function renderNodes(nodes: any[], level = 0) {
    return nodes.map((node: any, index: number) => {
      const isFolder = node.type === "folder";
      const hasChildren = node.children?.length > 0;

      return (
        <TreeNode
          key={node._id}
          nodeId={node._id}
          level={level}
          isLast={index === nodes.length - 1}
        >
          <ContextMenu>
            <ContextMenuTrigger>
              <TreeNodeTrigger
                onClick={() => {
                  if (node.type === "request") {
                  }
                  onSelectRequest(node);
                }}
              >
                <TreeExpander hasChildren={hasChildren} />

                <TreeIcon
                  icon={
                    isFolder ? (
                      <Folder className="h-4 w-4" />
                    ) : (
                      <FileCode className="h-4 w-4 text-green-600" />
                    )
                  }
                />

                <TreeLabel
                  onClick={() => {
                    // onSelectRequest(node);
                    console.log("hello");
                  }}
                >
                  {node.method && (
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded ${getMethodColor(
                        node.method,
                      )}`}
                    >
                      {node.method}
                    </span>
                  )}

                  {/* {node.method ? `${node.method} ` : ""} */}
                  <span className="px-1">{node.name}</span>
                </TreeLabel>
                <button
                  onClick={() => handelDeleteNode(deleteNode, node._id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </TreeNodeTrigger>
            </ContextMenuTrigger>

            {isFolder && (
              <ContextMenuContent>
                <ContextMenuItem onClick={() => createFolderHandler(node._id)}>
                  New Folder
                </ContextMenuItem>

                <ContextMenuItem onClick={() => createFileHandler(node._id)}>
                  New Request
                </ContextMenuItem>

                <ContextMenuItem className="text-red-600">
                  Delete
                </ContextMenuItem>
              </ContextMenuContent>
            )}
          </ContextMenu>

          {hasChildren && (
            <TreeNodeContent hasChildren>
              {renderNodes(node.children, level + 1)}
            </TreeNodeContent>
          )}
        </TreeNode>
      );
    });
  }

  return (
    <TreeProvider
      defaultExpandedIds={["users", "auth"]}
      onSelectionChange={(ids) => console.log("Selected:", ids)}
    >
      <TreeView>{renderNodes(tree)}</TreeView>
    </TreeProvider>
  );
}

function buildTree(nodes: any[]) {
  const map = {} as any;
  const roots: any[] = [];

  nodes.forEach((n) => (map[n._id] = { ...n, children: [] }));

  nodes.forEach((n) => {
    if (n.parentId) {
      map[n.parentId]?.children.push(map[n._id]);
    } else {
      roots.push(map[n._id]);
    }
  });

  return roots;
}

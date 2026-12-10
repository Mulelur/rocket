"use client";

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
  ContextMenuSeparator,
} from "@/components/ui/context-menu";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { cn, getMethodColor } from "@/lib/utils";
import type { Request } from "@/types";

import { useMutation, useQuery } from "convex/react";

import { Folder, FileCode, Plus, Trash2 } from "lucide-react";

type TreeItem = Doc<"nodes"> & { children: TreeItem[] };

interface CollectionsTreeProps {
  activeId?: string;
  onSelectRequest: (node: Request) => void;
  onDeleteNode: (id: string) => void;
  onCreateCollection: () => void;
}

export default function CollectionsTree({
  activeId,
  onSelectRequest,
  onDeleteNode,
  onCreateCollection,
}: CollectionsTreeProps) {
  const nodes = useQuery(api.collections.getNodes);

  const createFolder = useMutation(api.collections.createFolder);
  const createRequest = useMutation(api.collections.createRequest);

  const createFolderHandler = async (parentId: Id<"nodes">) => {
    try {
      await createFolder({ name: "New Folder", parentId });
    } catch (err) {
      console.error("Failed to create folder:", err);
    }
  };

  const createFileHandler = async (parentId: Id<"nodes">) => {
    const newRequest = {
      name: "New Request",
      method: "GET",
      parentId,
      url: "",
      headers: {},
      body: "",
      timestamp: Date.now(),
    };
    try {
      const id = await createRequest(newRequest);
      onSelectRequest({ ...newRequest, _id: id, type: "request" });
    } catch (err) {
      console.error("Failed to create request:", err);
    }
  };

  const confirmDelete = (node: Doc<"nodes">) => {
    if (
      node.type === "folder" &&
      !window.confirm(`Delete "${node.name}" and everything inside it?`)
    ) {
      return;
    }
    onDeleteNode(node._id);
  };

  if (nodes === undefined) {
    return (
      <div className="space-y-2 px-1">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-7 w-full" />
        ))}
      </div>
    );
  }

  const tree = buildTree(nodes);

  if (tree.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-4 text-center">
        <Folder className="mx-auto mb-2 text-gray-300" size={20} />
        <p className="text-sm font-medium text-gray-700">No collections yet</p>
        <p className="text-xs text-gray-500 mb-3">
          Group related requests into folders.
        </p>
        <Button
          size="sm"
          variant="outline"
          onClick={onCreateCollection}
          className="gap-1"
        >
          <Plus size={14} /> New collection
        </Button>
      </div>
    );
  }

  function renderNodes(items: TreeItem[], level = 0) {
    return items.map((node, index) => {
      const isFolder = node.type === "folder";
      const hasChildren = node.children.length > 0;

      return (
        <TreeNode
          key={node._id}
          nodeId={node._id}
          level={level}
          isLast={index === items.length - 1}
        >
          <ContextMenu>
            <ContextMenuTrigger>
              <TreeNodeTrigger
                className={cn(
                  "pr-1",
                  activeId === node._id && "bg-blue-50 hover:bg-blue-50",
                )}
                onClick={() => onSelectRequest(toRequest(node))}
              >
                <TreeExpander hasChildren={hasChildren} />

                <TreeIcon
                  hasChildren={isFolder}
                  icon={
                    isFolder ? undefined : (
                      <FileCode className="h-4 w-4 text-green-600" />
                    )
                  }
                />

                <TreeLabel className="flex min-w-0 items-center">
                  {node.method && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] font-semibold rounded ${getMethodColor(
                        node.method,
                      )}`}
                    >
                      {node.method}
                    </span>
                  )}
                  <span className="px-1 truncate">{node.name}</span>
                </TreeLabel>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    confirmDelete(node);
                  }}
                  className="ml-auto opacity-100 md:opacity-0 md:group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                  aria-label={`Delete ${node.name}`}
                  title={
                    isFolder
                      ? "Delete folder and its contents"
                      : "Delete request"
                  }
                >
                  <Trash2 size={14} />
                </button>
              </TreeNodeTrigger>
            </ContextMenuTrigger>

            <ContextMenuContent>
              {isFolder && (
                <>
                  <ContextMenuItem onClick={() => createFileHandler(node._id)}>
                    New Request
                  </ContextMenuItem>
                  <ContextMenuItem
                    onClick={() => createFolderHandler(node._id)}
                  >
                    New Folder
                  </ContextMenuItem>
                  <ContextMenuSeparator />
                </>
              )}
              <ContextMenuItem
                className="text-red-600"
                onClick={() => confirmDelete(node)}
              >
                Delete
              </ContextMenuItem>
            </ContextMenuContent>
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
    <TreeProvider>
      <TreeView>{renderNodes(tree)}</TreeView>
    </TreeProvider>
  );
}

function toRequest(node: TreeItem): Request {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { children, ...doc } = node;
  return doc as unknown as Request;
}

/** Builds a folder tree (folders first, then requests, alphabetically). */
function buildTree(nodes: Doc<"nodes">[]): TreeItem[] {
  const map = new Map<string, TreeItem>();
  const roots: TreeItem[] = [];

  nodes.forEach((n) => map.set(n._id, { ...n, children: [] }));

  nodes.forEach((n) => {
    const item = map.get(n._id)!;
    const parent = n.parentId ? map.get(n.parentId) : undefined;
    // Nodes whose parent no longer exists are shown at the root instead of
    // silently disappearing.
    (parent ? parent.children : roots).push(item);
  });

  const sort = (items: TreeItem[]) => {
    items.sort((a, b) =>
      a.type !== b.type
        ? a.type === "folder"
          ? -1
          : 1
        : a.name.localeCompare(b.name),
    );
    items.forEach((i) => sort(i.children));
  };
  sort(roots);

  return roots;
}

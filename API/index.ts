export const handelDeleteNode = async (deleteNode: any, nodeId: any) => {
  try {
    await deleteNode({ id: nodeId });
  } catch (err) {
    console.log(err);
  }
};

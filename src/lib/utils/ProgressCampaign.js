export function campaignProgress(trees) {
    if (!trees || trees.length === 0) return 0;

    let totalStock = 0;
    let totalSold = 0;

    for (const tree of trees) {
      const stock = tree.stock || 0;
      const quantity = tree.quantity || 0;
      totalStock += stock;
      totalSold += Math.max(0, stock - quantity);
    }

    return totalStock > 0 ? Math.round((totalSold / totalStock) * 100) : 0;
  }
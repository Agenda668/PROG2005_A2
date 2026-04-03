
interface Item {
  itemId: string;
  itemName: string;
  category: string;
  quantity: number;
  price: number;
  supplierName: string;
  stockStatus: string;
  isPopular: boolean;
  comment?: string;
}


let items: Item[] = [];


function showMessage(msg: string, color: string = "black"): void {
  const el = document.getElementById("message")!;
  el.style.color = color;
  el.innerHTML = msg;
  setTimeout(() => el.innerHTML = "", 3000);
}


function addItem(): void {
  const itemId = (document.getElementById("itemId") as HTMLInputElement).value.trim();
  const itemName = (document.getElementById("itemName") as HTMLInputElement).value.trim();

  if (!itemId || !itemName) {
    showMessage("ID和名称必填", "red");
    return;
  }
  if (items.some(i => i.itemId === itemId)) {
    showMessage("ID已存在", "red");
    return;
  }

  const newItem: Item = {
    itemId,
    itemName,
    category: (document.getElementById("category") as HTMLInputElement).value,
    quantity: Number((document.getElementById("quantity") as HTMLInputElement).value),
    price: Number((document.getElementById("price") as HTMLInputElement).value),
    supplierName: (document.getElementById("supplierName") as HTMLInputElement).value,
    stockStatus: (document.getElementById("stockStatus") as HTMLInputElement).value,
    isPopular: (document.getElementById("isPopular") as HTMLInputElement).value.toLowerCase() === "yes",
    comment: (document.getElementById("comment") as HTMLTextAreaElement).value
  };

  items.push(newItem);
  showMessage("添加成功", "green");
  showAll();
}


function updateItem(): void {
  const name = (document.getElementById("itemName") as HTMLInputElement).value.trim();
  const index = items.findIndex(i => i.itemName.toLowerCase() === name.toLowerCase());
  if (index === -1) { showMessage("未找到", "red"); return; }

  items[index] = {
    itemId: items[index].itemId,
    itemName: name,
    category: (document.getElementById("category") as HTMLInputElement).value,
    quantity: Number((document.getElementById("quantity") as HTMLInputElement).value),
    price: Number((document.getElementById("price") as HTMLInputElement).value),
    supplierName: (document.getElementById("supplierName") as HTMLInputElement).value,
    stockStatus: (document.getElementById("stockStatus") as HTMLInputElement).value,
    isPopular: (document.getElementById("isPopular") as HTMLInputElement).value.toLowerCase() === "yes",
    comment: (document.getElementById("comment") as HTMLTextAreaElement).value
  };
  showMessage("更新成功", "green");
  showAll();
}


function deleteItem(): void {
  const name = (document.getElementById("itemName") as HTMLInputElement).value.trim();
  if (!confirm("确认删除？")) return;
  items = items.filter(i => i.itemName.toLowerCase() !== name.toLowerCase());
  showMessage("删除成功", "green");
  showAll();
}


function searchItem(): void {
  const key = (document.getElementById("searchName") as HTMLInputElement).value.toLowerCase();
  const result = items.filter(i => i.itemName.toLowerCase().includes(key));
  renderList(result);
}


function showAll(): void {
  renderList(items);
}


function showPopular(): void {
  renderList(items.filter(i => i.isPopular));
}


function renderList(list: Item[]): void {
  const el = document.getElementById("itemList")!;
  let html = "<h3>Items:</h3>";
  list.forEach(i => {
    html += `
      <div class="item">
        ${i.itemId} | ${i.itemName} | ${i.category} | Qty:${i.quantity} | $${i.price} | ${i.stockStatus} | Popular:${i.isPopular?"Yes":"No"}
      </div>
    `;
  });
  el.innerHTML = html;
}
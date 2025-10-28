export const saveItemInLocal = (name: string, value: any) => {
  localStorage.setItem(name, JSON.stringify(value));
};

export const getItemFromLocal = (name: string) => {
  const item = localStorage.getItem(name);
  if (!item) return null; // handle null safely
  try {
    return JSON.parse(item);
  } catch (error) {
    console.error("Error parsing JSON from localStorage:", error);
    return null;
  }
};


export const removeItemsFromLocal = ()=>{
  localStorage.clear()
}
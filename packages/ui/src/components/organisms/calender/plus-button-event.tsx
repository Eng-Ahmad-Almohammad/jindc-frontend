export function PlusButtonEvent({
  date,
  el,
  openModalRef,
}: {
  date: Date;
  el: HTMLElement;
  openModalRef: { open: (date: string) => void };
}) {
  // Use local date parts to avoid timezone shifting the day.
  const yyyy = String(date.getFullYear());
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const dateStr = `${yyyy}-${mm}-${dd}`;
  if (!dateStr) return;

  // Ensure cell is position relative so the absolute button is positioned correctly

  el.style.position = "relative";

  const plusButton = document.createElement("button");
  plusButton.type = "button";
  plusButton.className = "fc-day-plus-button";
  plusButton.setAttribute("aria-label", "Add event");
  plusButton.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>';
  plusButton.onclick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    // Use ref to open modal with the selected date
    openModalRef.open(dateStr);
  };

  el.appendChild(plusButton);
}

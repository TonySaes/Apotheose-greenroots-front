export function formatDateToDisplay(dateString, month = "2-digit") {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: month,
      year: "numeric"
    });
};

export function formatDateToIso(dateString) {
    if (!dateString) return "";
    return new Date(dateString).toISOString();
};
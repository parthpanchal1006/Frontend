function validateForm(data) {
  const title = data.title.trim();

  if (title.length === 0) {
    return "Title is required";
  }

  if (title.length < 3) {
    return "Title must be at least 3 characters";
  }

  if (title.length > 60) {
    return "Title must not exceed 60 characters";
  }

  if (!data.subject || data.subject.trim() === "") {
    return "Please choose a subject";
  }

  return "";
}

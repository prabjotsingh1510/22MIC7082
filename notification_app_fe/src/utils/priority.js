export const getPriority = (type) => {
  switch (type) {
    case "Placement":
      return "High";

    case "Result":
      return "Medium";

    default:
      return "Low";
  }
};
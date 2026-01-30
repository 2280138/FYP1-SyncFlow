const ROLE_STYLES = {
  admin: {
    bg: "bg-red-100 dark:bg-red-900/50",
    text: "text-red-700 dark:text-red-300",
    label: "Admin",
  },
  projectmanager: {
    bg: "bg-purple-100 dark:bg-purple-900/50",
    text: "text-purple-700 dark:text-purple-300",
    label: "Project Manager",
  },
  developer: {
    bg: "bg-blue-100 dark:bg-blue-900/50",
    text: "text-blue-700 dark:text-blue-300",
    label: "Developer",
  },
  tester: {
    bg: "bg-green-100 dark:bg-green-900/50",
    text: "text-green-700 dark:text-green-300",
    label: "Tester",
  },
};

const RoleBadge = ({ role }) => {
  const style = ROLE_STYLES[role] || ROLE_STYLES.developer;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-lg ${style.bg} ${style.text} text-sm font-medium`}
    >
      {style.label}
    </span>
  );
};

export default RoleBadge;

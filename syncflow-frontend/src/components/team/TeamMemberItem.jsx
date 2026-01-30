const TeamMemberItem = ({ member }) => {
  return (
    <div className="bg-gray-800 px-3 py-2 rounded flex justify-between items-center">
      <div>
        <p className="font-medium text-sm text-white">
          {member.name}
        </p>
        <p className="text-xs text-gray-400">
          {member.role}
        </p>
      </div>

      <span className="text-xs bg-gray-700 px-2 py-1 rounded">
        {member.tasksCount ?? 0}
      </span>
    </div>
  );
};

export default TeamMemberItem;

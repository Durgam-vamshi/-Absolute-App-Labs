

const TaskCard = ({ task }) => {
  return (
    <div className="bg-[#E3E3E3] rounded-md p-3 mb-2 ">
      <p className="font-semibold text-[#1B3C53] text-sm">
        {task.title}
      </p>

      <p className="text-xs text-[#456882] mt-1">
        Status: {task.status}
      </p>
    </div>
  );
};

export default TaskCard;

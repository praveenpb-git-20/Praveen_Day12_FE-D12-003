function EmployeeCard({
  name,
  position,
  department,
}) {
  return (
    <div className="employee-card">

      <div className="avatar">
        {name.charAt(0)}
      </div>

      <h3>{name}</h3>

      <p>{position}</p>

      <span>{department}</span>

    </div>
  );
}

export default EmployeeCard;
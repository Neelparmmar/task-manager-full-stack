import "./TaskFileInput.css";

const TaskFileInput = ({
  fileInputRef,
  formik,
  isEdit = false,
  initialFile = null,
}) => {
  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    formik.setFieldValue("file", e.target.files[0]);
  };

  let labelText = "Upload File";

  if (formik.values.file) {
    if (formik.values.file instanceof File) {
      labelText = formik.values.file.name;
    } else {
      labelText = formik.values.file;
    }
  } else if (isEdit && initialFile) {
    labelText = initialFile;
  }

  return (
    <>
      <input
        type="file"
        name="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="task-layout-file"
      />
      <label htmlFor="file" className="task-file-input" onClick={handleClick}>
        <span style={{ cursor: "pointer" }}>{labelText}</span>
      </label>
    </>
  );
};

export default TaskFileInput;

import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from "react";


function ToDoList() {
    const [tasks, setTasks] = useState(["Задача 1", "Задача 2"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask]);
            setNewTask("");
        }
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] =
                [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] =
                [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    return (
        <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
            <div className="bg-primary text-white py-4 mb-4 shadow-sm">
                <div className="container">
                    <h1 className="h2 mb-0">
                        <i className="bi bi-check2-square me-2"></i>
                        Мой список дел
                    </h1>
                    <p className="text-white-50 mb-0 mt-1">Организуйте свои задачи</p>
                </div>
            </div>

            <div className="container pb-5">
                <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
                    <label className="form-label fw-bold text-secondary mb-2">
                        Новая задача
                    </label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control form-control-lg border-0 bg-light"
                            placeholder="Введите задачу..."
                            value={newTask}
                            onChange={handleInputChange}
                            onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        />
                        <button
                            className="btn btn-primary px-4"
                            onClick={addTask}
                            type="button"
                        >
                            <i className="bi bi-plus-lg me-1"></i>
                            Добавить
                        </button>
                    </div>
                    <small className="text-muted mt-2 d-block">
                        <i className="bi bi-info-circle me-1"></i>
                        Нажмите Enter для быстрого добавления
                    </small>
                </div>

                {tasks.length > 0 && (
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="fw-bold text-secondary mb-0">
                            Активные задачи
                        </h5>
                        <span className="badge bg-primary rounded-pill px-3 py-2">
                            {"Задач:"} {tasks.length}
                        </span>
                    </div>
                )}

                {tasks.length === 0 ? (
                    <div className="text-center py-5">
                        <div className="display-1 text-muted mb-3">
                            <i className="bi bi-inbox"></i>
                        </div>
                        <h4 className="text-secondary">Список дел пуст</h4>
                        <p className="text-muted">Добавьте новую задачу</p>
                    </div>
                ) : (
                    <div className="row g-3">
                        {tasks.map((task, index) => (
                            <div key={index} className="col-12">
                                <div
                                    className="bg-white rounded-4 shadow-sm p-3 d-flex justify-content-between align-items-center"
                                    style={{
                                        borderLeft: '6px solid #0d6efd',
                                        transition: 'transform 0.2s, box-shadow 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                        e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '';
                                    }}
                                >
                                    <div className="d-flex align-items-center flex-grow-1 me-3">
                                        <span className="badge bg-primary me-3 rounded-circle"
                                            style={{ width: '30px', height: '30px', lineHeight: '20px' }}>
                                            {index + 1}
                                        </span>
                                        <span className="fs-5">{task}</span>
                                    </div>
                                    <div className="btn-group" role="group">
                                        <button
                                            className="btn btn-outline-danger btn-sm rounded-start"
                                            onClick={() => deleteTask(index)}
                                            title="Удалить"
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                        <button
                                            className="btn btn-outline-secondary btn-sm"
                                            onClick={() => moveTaskUp(index)}
                                            disabled={index === 0}
                                            title="Переместить вверх"
                                        >
                                            <i className="bi bi-arrow-up"></i>
                                        </button>
                                        <button
                                            className="btn btn-outline-secondary btn-sm rounded-end"
                                            onClick={() => moveTaskDown(index)}
                                            disabled={index === tasks.length - 1}
                                            title="Переместить вниз"
                                        >
                                            <i className="bi bi-arrow-down"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {tasks.length > 1 && (
                    <div className="text-center mt-4">
                        <small className="text-muted">
                            <i className="bi bi-arrow-up me-1"></i>
                            <i className="bi bi-arrow-down me-2"></i>
                            Используйте стрелки для изменения порядка задач
                        </small>
                    </div>
                )}
            </div>
        </div>
    )
}
export default ToDoList
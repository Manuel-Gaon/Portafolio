(() => {
    "use strict";

    const STORAGE_KEY = "freelanceflow.projects.v1";
    const STATUSES = ["pendiente", "en-progreso", "completado"];
    const PRIORITIES = ["baja", "media", "alta"];

    const STATUS_LABELS = {
        pendiente: "Pendiente",
        "en-progreso": "En progreso",
        completado: "Completado",
    };

    const PRIORITY_LABELS = {
        baja: "Baja",
        media: "Media",
        alta: "Alta",
    };

    const form = document.getElementById("project-form");
    const projectList = document.getElementById("project-list");
    const emptyState = document.getElementById("empty-state");
    const resultsCount = document.getElementById("results-count");
    const formMessage = document.getElementById("form-message");
    const storageMessage = document.getElementById("storage-message");
    const cancelEditButton = document.getElementById("cancel-edit");
    const submitButton = document.getElementById("submit-project");
    const formTitle = document.getElementById("form-title");
    const detailPanel = document.getElementById("project-detail");
    const detailContent = document.getElementById("project-detail-content");
    const detailTitle = document.getElementById("detail-title");

    const fields = {
        name: document.getElementById("project-name"),
        client: document.getElementById("project-client"),
        summary: document.getElementById("project-summary"),
        dueDate: document.getElementById("project-due-date"),
        status: document.getElementById("project-status"),
        priority: document.getElementById("project-priority"),
        stack: document.getElementById("project-stack"),
    };

    const fieldErrors = {
        name: document.getElementById("name-error"),
        client: document.getElementById("client-error"),
        summary: document.getElementById("summary-error"),
        dueDate: document.getElementById("due-date-error"),
        status: document.getElementById("status-error"),
        priority: document.getElementById("priority-error"),
        stack: document.getElementById("stack-error"),
    };

    const fieldErrorIds = Object.fromEntries(
        Object.keys(fieldErrors).map((key) => [key, fieldErrors[key].id])
    );

    const searchInput = document.getElementById("search-projects");
    const filterStatus = document.getElementById("filter-status");
    const filterPriority = document.getElementById("filter-priority");
    const clearFiltersButton = document.getElementById("clear-filters");

    let projects = [];
    let editingId = null;
    let selectedProjectId = null;
    let storageWarning = "";
    let filters = { search: "", status: "", priority: "" };

    function asString(value, maxLength = 1000) {
        return typeof value === "string" ? value.slice(0, maxLength) : "";
    }

    function parseStack(value) {
        if (Array.isArray(value)) {
            return value
                .filter((item) => typeof item === "string")
                .map((item) => item.trim())
                .filter(Boolean);
        }

        if (typeof value !== "string") return [];

        return value
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
    }

    function normalizeProject(item) {
        if (!item || typeof item !== "object") return null;

        const id = asString(item.id, 100);
        const name = asString(item.name, 100).trim();
        if (!id || !name) return null;

        return {
            id,
            name,
            client: asString(item.client, 100).trim(),
            summary: asString(item.summary, 600).trim(),
            dueDate: asString(item.dueDate, 10),
            status: STATUSES.includes(item.status) ? item.status : "pendiente",
            priority: PRIORITIES.includes(item.priority) ? item.priority : "media",
            stack: parseStack(item.stack),
            createdAt: asString(item.createdAt, 50),
            updatedAt: asString(item.updatedAt, 50),
        };
    }

    function loadProjects() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (!saved) return [];

            const parsed = JSON.parse(saved);
            if (!Array.isArray(parsed)) throw new Error("Formato no válido");

            return parsed.map(normalizeProject).filter(Boolean);
        } catch (error) {
            storageWarning = "No se pudieron leer los datos guardados. Los proyectos existentes no se han modificado.";
            return [];
        }
    }

    function saveProjects() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
            storageWarning = "";
            return true;
        } catch (error) {
            storageWarning = "No se pudo guardar en localStorage. Los cambios siguen visibles, pero podrían perderse al recargar.";
            return false;
        }
    }

    function createId() {
        if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
            return globalThis.crypto.randomUUID();
        }

        return `project-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }

    function scrollToElement(element) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }

    function readForm() {
        return {
            name: fields.name.value.trim(),
            client: fields.client.value.trim(),
            summary: fields.summary.value.trim(),
            dueDate: fields.dueDate.value,
            status: fields.status.value,
            priority: fields.priority.value,
            stack: fields.stack.value.trim(),
        };
    }

    function validate(data) {
        const errors = {};

        if (!data.name) {
            errors.name = "El nombre es obligatorio.";
        } else if (data.name.length > 100) {
            errors.name = "El nombre no puede superar 100 caracteres.";
        }

        if (data.client.length > 100) {
            errors.client = "El cliente no puede superar 100 caracteres.";
        }

        if (!data.summary) {
            errors.summary = "El resumen es obligatorio.";
        } else if (data.summary.length > 600) {
            errors.summary = "El resumen no puede superar 600 caracteres.";
        }

        if (data.dueDate && !isValidDate(data.dueDate)) {
            errors.dueDate = "Introduce una fecha válida.";
        }

        if (!STATUSES.includes(data.status)) {
            errors.status = "Selecciona un estado válido.";
        }

        if (!PRIORITIES.includes(data.priority)) {
            errors.priority = "Selecciona una prioridad válida.";
        }

        if (data.stack.length > 300) {
            errors.stack = "El stack no puede superar 300 caracteres.";
        }

        return errors;
    }

    function isValidDate(value) {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        if (!match) return false;

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const date = new Date(Date.UTC(year, month - 1, day));

        return date.getUTCFullYear() === year &&
            date.getUTCMonth() === month - 1 &&
            date.getUTCDate() === day;
    }

    function clearErrors() {
        Object.keys(fieldErrors).forEach((key) => setFieldError(key, ""));
        setFormMessage("");
    }

    function setFieldError(key, message) {
        const field = fields[key];
        const error = fieldErrors[key];
        if (!field || !error) return;

        error.textContent = message;
        if (message) {
            field.setAttribute("aria-invalid", "true");
            field.setAttribute("aria-describedby", fieldErrors[key].id || fieldErrorIds[key]);
        } else {
            field.removeAttribute("aria-invalid");
            field.removeAttribute("aria-describedby");
        }
    }

    function setFormMessage(message, type = "") {
        formMessage.textContent = message;
        if (type) {
            formMessage.dataset.type = type;
        } else {
            delete formMessage.dataset.type;
        }
    }

    function resetForm() {
        form.reset();
        editingId = null;
        clearErrors();
        formTitle.textContent = "Nuevo proyecto";
        submitButton.textContent = "Crear proyecto";
        cancelEditButton.hidden = true;
    }

    function startEditing(id) {
        const project = projects.find((item) => item.id === id);
        if (!project) return;

        editingId = id;
        fields.name.value = project.name;
        fields.client.value = project.client;
        fields.summary.value = project.summary;
        fields.dueDate.value = project.dueDate;
        fields.status.value = project.status;
        fields.priority.value = project.priority;
        fields.stack.value = project.stack.join(", ");

        clearErrors();
        formTitle.textContent = "Editar proyecto";
        submitButton.textContent = "Guardar cambios";
        cancelEditButton.hidden = false;
        scrollToElement(form);
        fields.name.focus();
    }

    function persistAndRender(message, type = "success") {
        const saved = saveProjects();
        render();
        setFormMessage(message, saved ? type : "warning");
    }

    function deleteProject(id) {
        const project = projects.find((item) => item.id === id);
        if (!project) return;

        const confirmed = window.confirm(`¿Eliminar el proyecto “${project.name}”? Esta acción no se puede deshacer.`);
        if (!confirmed) return;

        projects = projects.filter((item) => item.id !== id);
        if (selectedProjectId === id) selectedProjectId = null;
        if (editingId === id) resetForm();

        persistAndRender("Proyecto eliminado.");
    }

    function setText(id, value) {
        document.getElementById(id).textContent = String(value);
    }

    function renderDashboard() {
        setText("count-total", projects.length);
        setText("count-pendiente", projects.filter((project) => project.status === "pendiente").length);
        setText("count-en-progreso", projects.filter((project) => project.status === "en-progreso").length);
        setText("count-completado", projects.filter((project) => project.status === "completado").length);
    }

    function getFilteredProjects() {
        const query = filters.search.trim().toLocaleLowerCase("es");

        return projects.filter((project) => {
            const matchesSearch = !query ||
                project.name.toLocaleLowerCase("es").includes(query) ||
                project.client.toLocaleLowerCase("es").includes(query);
            const matchesStatus = !filters.status || project.status === filters.status;
            const matchesPriority = !filters.priority || project.priority === filters.priority;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }

    function createButton(label, action, id, className = "button") {
        const button = document.createElement("button");
        button.type = "button";
        button.className = className;
        button.textContent = label;
        button.dataset.action = action;
        if (id) button.dataset.id = id;
        return button;
    }

    function renderProjects() {
        const filtered = getFilteredProjects();
        const hasProjects = projects.length > 0;

        projectList.replaceChildren(...filtered.map(createProjectCard));
        emptyState.hidden = filtered.length > 0;
        resultsCount.textContent = `${filtered.length} de ${projects.length}`;

        const emptyTitle = emptyState.querySelector("h3");
        const emptyText = emptyState.querySelector("p");
        if (!hasProjects) {
            emptyTitle.textContent = "Aún no tienes proyectos";
            emptyText.textContent = "Crea tu primer proyecto con el formulario de arriba.";
        } else if (filtered.length === 0) {
            emptyTitle.textContent = "No hay resultados";
            emptyText.textContent = "Prueba con otra búsqueda o limpia los filtros.";
        }
    }

    function createProjectCard(project) {
        const article = document.createElement("article");
        article.className = "project-card";
        article.dataset.id = project.id;

        const header = document.createElement("div");
        header.className = "project-card__header";

        const name = document.createElement("h3");
        name.textContent = project.name;

        const status = document.createElement("span");
        status.className = `badge badge--${project.status}`;
        status.textContent = STATUS_LABELS[project.status];

        header.append(name, status);

        const client = document.createElement("p");
        client.className = "project-card__client";
        client.textContent = project.client ? `Cliente: ${project.client}` : "Sin cliente indicado";

        const summary = document.createElement("p");
        summary.className = "project-card__summary";
        summary.textContent = project.summary || "Sin resumen";

        const meta = document.createElement("p");
        meta.className = "project-card__meta";

        const due = document.createElement("span");
        due.textContent = `Fecha límite: ${formatDate(project.dueDate) || "no indicada"}`;

        const priority = document.createElement("span");
        priority.className = `priority--${project.priority}`;
        priority.textContent = `Prioridad: ${PRIORITY_LABELS[project.priority]}`;

        meta.append(due, priority);

        const stack = document.createElement("ul");
        stack.className = "tag-list";
        stack.setAttribute("aria-label", "Stack tecnológico");

        if (project.stack.length === 0) {
            const item = document.createElement("li");
            item.textContent = "Stack no indicado";
            stack.append(item);
        } else {
            project.stack.forEach((technology) => {
                const item = document.createElement("li");
                item.textContent = technology;
                stack.append(item);
            });
        }

        const actions = document.createElement("div");
        actions.className = "project-actions";
        actions.append(
            createButton("Ver", "view", project.id),
            createButton("Editar", "edit", project.id),
            createButton("Eliminar", "delete", project.id, "button button--danger")
        );

        article.append(header, client, summary, meta, stack, actions);
        return article;
    }

    function renderDetail() {
        if (!selectedProjectId) {
            detailPanel.hidden = true;
            detailContent.replaceChildren();
            return;
        }

        const project = projects.find((item) => item.id === selectedProjectId);
        if (!project) {
            selectedProjectId = null;
            detailPanel.hidden = true;
            detailContent.replaceChildren();
            return;
        }

        detailTitle.textContent = project.name;
        detailPanel.hidden = false;

        const grid = document.createElement("dl");
        grid.className = "detail-grid";

        appendDefinition(grid, "Cliente", project.client || "No indicado");
        appendDefinition(grid, "Estado", STATUS_LABELS[project.status]);
        appendDefinition(grid, "Prioridad", PRIORITY_LABELS[project.priority]);
        appendDefinition(grid, "Fecha límite", formatDate(project.dueDate) || "No indicada");
        appendDefinition(grid, "Creado", formatDateTime(project.createdAt) || "No disponible");
        appendDefinition(grid, "Actualizado", formatDateTime(project.updatedAt) || "No disponible");

        const summary = document.createElement("div");
        summary.className = "full-width";
        const summaryTitle = document.createElement("dt");
        summaryTitle.textContent = "Resumen";
        const summaryContent = document.createElement("dd");
        summaryContent.className = "detail-summary";
        summaryContent.textContent = project.summary || "Sin resumen";
        summary.append(summaryTitle, summaryContent);
        grid.append(summary);

        const stackSection = document.createElement("div");
        stackSection.className = "full-width";
        const stackTitle = document.createElement("dt");
        stackTitle.textContent = "Stack tecnológico";
        const stackContent = document.createElement("dd");
        if (project.stack.length === 0) {
            stackContent.textContent = "No indicado";
        } else {
            const list = document.createElement("ul");
            list.className = "tag-list";
            project.stack.forEach((technology) => {
                const item = document.createElement("li");
                item.textContent = technology;
                list.append(item);
            });
            stackContent.append(list);
        }
        stackSection.append(stackTitle, stackContent);
        grid.append(stackSection);

        const actions = document.createElement("div");
        actions.className = "detail-actions";
        actions.append(
            createButton("Editar", "edit", project.id),
            createButton("Eliminar", "delete", project.id, "button button--danger")
        );

        detailContent.replaceChildren(grid, actions);
    }

    function appendDefinition(list, term, description) {
        const wrapper = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = term;
        dd.textContent = description;
        wrapper.append(dt, dd);
        list.append(wrapper);
    }

    function formatDate(value) {
        if (!value || !isValidDate(value)) return "";
        const [year, month, day] = value.split("-");
        return `${day}/${month}/${year}`;
    }

    function formatDateTime(value) {
        if (!value) return "";
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return "";

        return date.toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" });
    }

    function renderStorageMessage() {
        storageMessage.textContent = storageWarning;
        if (storageWarning) {
            storageMessage.dataset.type = "warning";
        } else {
            delete storageMessage.dataset.type;
        }
    }

    function render() {
        renderDashboard();
        renderProjects();
        renderDetail();
        renderStorageMessage();
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearErrors();

        const data = readForm();
        const errors = validate(data);

        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, message]) => setFieldError(key, message));
            setFormMessage("Revisa los campos marcados.", "warning");

            const firstInvalidKey = Object.keys(errors)[0];
            fields[firstInvalidKey].focus();
            return;
        }

        const now = new Date().toISOString();
        const normalizedData = { ...data, stack: parseStack(data.stack) };

        if (editingId) {
            const id = editingId;
            projects = projects.map((project) =>
                project.id === id
                    ? { ...project, ...normalizedData, updatedAt: now }
                    : project
            );
            selectedProjectId = id;
            resetForm();
            persistAndRender("Proyecto actualizado.");
        } else {
            const project = {
                id: createId(),
                ...normalizedData,
                createdAt: now,
                updatedAt: now,
            };

            projects.push(project);
            selectedProjectId = project.id;
            resetForm();
            persistAndRender("Proyecto creado.");
        }
    });

    cancelEditButton.addEventListener("click", () => {
        resetForm();
    });

    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const id = button.dataset.id || selectedProjectId;
        if (!id) return;

        if (button.dataset.action === "view") {
            selectedProjectId = id;
            renderDetail();
            scrollToElement(document.getElementById("project-detail"));
        } else if (button.dataset.action === "edit") {
            startEditing(id);
        } else if (button.dataset.action === "delete") {
            deleteProject(id);
        }
    });

    document.getElementById("close-detail").addEventListener("click", () => {
        selectedProjectId = null;
        renderDetail();
    });

    searchInput.addEventListener("input", () => {
        filters.search = searchInput.value;
        renderProjects();
    });

    filterStatus.addEventListener("change", () => {
        filters.status = filterStatus.value;
        renderProjects();
    });

    filterPriority.addEventListener("change", () => {
        filters.priority = filterPriority.value;
        renderProjects();
    });

    clearFiltersButton.addEventListener("click", () => {
        filters = { search: "", status: "", priority: "" };
        searchInput.value = "";
        filterStatus.value = "";
        filterPriority.value = "";
        renderProjects();
        searchInput.focus();
    });

    // Keep two open tabs synchronized without overwriting external changes blindly.
    window.addEventListener("storage", (event) => {
        if (event.key !== STORAGE_KEY) return;
        projects = loadProjects();
        render();
    });

    // Wire native field errors to their messages.
    Object.keys(fields).forEach((key) => {
        fields[key].setAttribute("aria-describedby", fieldErrorIds[key]);
    });

    projects = loadProjects();
    render();
})();

function save_tasks()
{
    localStorage.setItem("tasks_v1", JSON.stringify(JS_task_array));
}

function load_tasks()
{
    const data = localStorage.getItem("tasks_v1");
    if(data)
    {
        JS_task_array = JSON.parse(data);
        render_tasks(JS_task_array);
    }
}

const task_form = document.getElementById("task_form");
let DOM_task_list = document.querySelector(".task_list");
let JS_task_array = [];
load_tasks();

function create_card(task) 
{
    let h3 = document.createElement("h3");
    h3.textContent = task.title;

    let p = document.createElement("p");
    p.textContent = task.description;

    let btn_del = document.createElement("button");
    btn_del.textContent = "Delete";
    btn_del.classList.add("btn_del");

    let btn_cmplt = document.createElement("button");
    btn_cmplt.textContent = "Completed";
    btn_cmplt.classList.add("btn_cmplt");

    let card = document.createElement("div");
    card.append(h3, p, btn_cmplt, btn_del);
    card.classList.add("card", task.priority.toLowerCase());
    card.dataset.id = task.id;

    if(task.t_status)
        card.classList.add("completed");
    
    return card;
}

function render_tasks(all_tasks) 
{
    DOM_task_list.innerHTML = "";

    const cmplt_tasks = all_tasks.filter(t => t.t_status);
    const pndg_tasks = all_tasks.filter(t => !t.t_status);

    [...pndg_tasks, ...cmplt_tasks].forEach((e) => {
        DOM_task_list.append(create_card(e));
    });
}

task_form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(task_form);

    let title = data.get("task");
    let description = data.get("description");
    let priority = data.get("prty");

    if (!priority || !title?.trim()) 
    {
        if(!title?.trim())
            alert("Enter a Title for the Task.");
        if(!priority)
            alert("Choose a Priority.");
    }
    else 
    {
        let task = {
            id: crypto.randomUUID(),
            title: title,
            description: description,
            priority: priority,
            t_status: false,
        };

        JS_task_array.push(task);
        render_tasks(JS_task_array);
        save_tasks();
        task_form.reset();
    }
});

DOM_task_list.addEventListener("click", e => {
    const card = e.target.closest(".card");
    if(!card) return;

    const id = card.dataset.id;

    if(e.target.classList.contains("btn_del"))
    {
        JS_task_array = JS_task_array.filter(t => t.id !== id);
        render_tasks(JS_task_array);
        save_tasks();
        return;
    }

    if(e.target.classList.contains("btn_cmplt"))
    {
        const task = JS_task_array.find(t => t.id === id);
        if(!task)
            return;

        task.t_status = !task.t_status;
        render_tasks(JS_task_array);
        save_tasks();
    }
});

function apply_filters(status_filter, priority_filter, searched_text)
{
    let tasks = JS_task_array;

    if(status_filter === "Completed")
        tasks = tasks.filter(t => t.t_status === true);
    else if(status_filter === "Remaining")
        tasks = tasks.filter(t => t.t_status === false);

    if(priority_filter !== "All")
        tasks = tasks.filter(t => priority_filter === t.priority);

    if(searched_text === "")
        tasks = tasks;
    else
        tasks = tasks.filter(t => t.title.toLowerCase().includes(searched_text.toLowerCase().trim()));

    render_tasks(tasks);
}

let aside = document.getElementById("aside");

aside.addEventListener("submit", e => {
    e.preventDefault();
    console.log("submit working.");

    let searched = document.getElementById("search_form");
    const s_data = new FormData(searched);
    let filters = document.getElementById("filter_form");
    const f_data = new FormData(filters);

    let status_filter = f_data.get("status");
    let priority_filter = f_data.get("priority");
    let searched_text = s_data.get("search");
    
    apply_filters(status_filter, priority_filter, searched_text);
});

aside.addEventListener("change", e => {
    e.preventDefault();
    console.log("change working.");
    
    let searched = document.getElementById("search_form");
    const s_data = new FormData(searched);
    let filters = document.getElementById("filter_form");
    const f_data = new FormData(filters);

    let status_filter = f_data.get("status");
    let priority_filter = f_data.get("priority");
    let searched_text = s_data.get("search");

    apply_filters(status_filter, priority_filter, searched_text);
});

let clear = document.getElementById("clr_search_btn");
let search_bar = document.getElementById("search_text");

clear.addEventListener("click", e => {
    e.preventDefault();

    console.log("clr working.");
    
    // let searched = document.getElementById("search_form");
    // const s_data = new FormData(searched);
    let filters = document.getElementById("filter_form");
    const f_data = new FormData(filters);

    let status_filter = f_data.get("status");
    let priority_filter = f_data.get("priority");
    let searched_text = "";

    search_bar.value = "";

    apply_filters(status_filter, priority_filter, searched_text);
});


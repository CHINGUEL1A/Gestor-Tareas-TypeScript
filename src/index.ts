import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

type Task = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};

const DATA_FILE = resolve(process.cwd(), "tareas.json");
const terminal = createInterface({ input, output });

function loadTasks(): Task[] {
  if (!existsSync(DATA_FILE)) return [];

  const parsed: unknown = JSON.parse(readFileSync(DATA_FILE, "utf8"));
  if (!Array.isArray(parsed)) {
    throw new Error("tareas.json debe contener una lista de tareas.");
  }

  return parsed.filter((item): item is Task =>
    typeof item === "object" && item !== null &&
    typeof item.id === "number" &&
    typeof item.title === "string" &&
    typeof item.completed === "boolean" &&
    typeof item.createdAt === "string"
  );
}

function saveTasks(tasks: Task[]): void {
  writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2) + "\n", "utf8");
}

function showTasks(tasks: Task[]): void {
  console.log("\n--- MIS TAREAS ---");
  if (tasks.length === 0) {
    console.log("Todavía no hay tareas.");
    return;
  }

  for (const task of tasks) {
    const status = task.completed ? "Hecha" : "Pendiente";
    console.log(String(task.id) + ". [" + status + "] " + task.title);
  }
}

async function askForTaskId(tasks: Task[]): Promise<number | null> {
  if (tasks.length === 0) {
    console.log("No hay tareas registradas.");
    return null;
  }

  showTasks(tasks);
  const answer = (await terminal.question("ID de la tarea: ")).trim();
  const id = Number(answer);
  if (!Number.isInteger(id) || !tasks.some((task) => task.id === id)) {
    console.log("Ese ID no corresponde a una tarea.");
    return null;
  }
  return id;
}

async function main(): Promise<void> {
  const tasks = loadTasks();
  console.log("Gestor de Tareas | TypeScript");
  console.log("Datos guardados en: " + DATA_FILE);

  for (;;) {
    console.log("\n1. Ver tareas");
    console.log("2. Agregar tarea");
    console.log("3. Cambiar estado de una tarea");
    console.log("4. Eliminar tarea");
    console.log("0. Guardar y salir");
    const option = (await terminal.question("Elige una opción: ")).trim();

    switch (option) {
      case "1":
        showTasks(tasks);
        break;
      case "2": {
        const title = (await terminal.question("Descripción de la tarea: ")).trim();
        if (!title) {
          console.log("La descripción no puede estar vacía.");
          break;
        }
        const id = tasks.reduce((maximum, task) => Math.max(maximum, task.id), 0) + 1;
        tasks.push({ id, title, completed: false, createdAt: new Date().toISOString() });
        saveTasks(tasks);
        console.log("Tarea " + id + " guardada.");
        break;
      }
      case "3": {
        const id = await askForTaskId(tasks);
        if (id === null) break;
        const task = tasks.find((item) => item.id === id);
        if (!task) break;
        task.completed = !task.completed;
        saveTasks(tasks);
        console.log("Estado actualizado: " + (task.completed ? "hecha" : "pendiente") + ".");
        break;
      }
      case "4": {
        const id = await askForTaskId(tasks);
        if (id === null) break;
        const index = tasks.findIndex((item) => item.id === id);
        tasks.splice(index, 1);
        saveTasks(tasks);
        console.log("Tarea eliminada.");
        break;
      }
      case "0":
        saveTasks(tasks);
        console.log("Tareas guardadas. ¡Hasta luego!");
        return;
      default:
        console.log("Opción no válida. Elige del 0 al 4.");
    }
  }
}

main()
  .catch((error: unknown) => {
    console.error("No se pudo iniciar el gestor de tareas:", error);
    process.exitCode = 1;
  })
  .finally(() => terminal.close());

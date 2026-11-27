import { spawn } from "child_process";
import { join } from "path";
import { existsSync } from "fs";
import { createProject, createPage, createWidget } from "../model.js";

const PYTHON = process.env.WICKED_PYTHON || "python";
const ANALYZE_PY = join(process.cwd(), "app", "src", "shared", "screenshotVision", "analyze.py");

/** Map detected widget type to a Wicked widget id and default props. */
export function widgetSpec(type, x, y, w, h, color, brightness) {
  const spec = { type: "text", x, y, w, h, props: {} };
  switch (type) {
    case "panel":
      spec.type = "panel";
      spec.props = { text: "", fill: color || "#2a2a2a", rounding: 8 };
      break;
    case "button":
      spec.type = "button";
      spec.props = { text: "Button", fill: color || "#4a4a4a", rounding: 6 };
      break;
    case "slider":
      spec.type = "slider";
      spec.props = { text: "", value: 50, min: 0, max: 100, accent: color || "#ffffff" };
      break;
    case "separator":
      spec.type = "separator";
      spec.props = { text: "" };
      break;
    case "text":
      spec.type = "text";
      spec.props = { text: "[text]", color: color || "#ffffff", fontSize: 14 };
      break;
    case "input":
      spec.type = "input";
      spec.props = { text: "", placeholder: "[input]", fill: color || "#3a3a3a", rounding: 4 };
      break;
    case "switch":
      spec.type = "switch";
      spec.props = { text: "", checked: false, accent: color || "#3CFF00" };
      break;
    case "combo":
      spec.type = "combo";
      spec.props = { text: "Select", options: [], value: 0 };
      break;
    default:
      spec.type = "text";
      spec.props = { text: "[widget]", color: color || "#ffffff", fontSize: 14 };
  }
  return spec;
}

/** Convert CV analysis result into a Wicked project JSON. */
export function analysisToProject(result, projectName = "From Screenshot") {
  const { window: win, widgets, image } = result || {};
  const project = createProject({ name: projectName, type: "window", language: "cpp", backend: "dx11" });

  const page = createPage({ name: "Main", w: image?.width ?? 800, h: image?.height ?? 600 });
  project.pages = [page];

  // Use detected window size as page size if available
  if (win) {
    page.w = win.w;
    page.h = win.h;
    page.props = { ...(page.props || {}), fill: win.color || "#1a1a1a", rounding: 8 };
  }

  // Add widgets, offset inside the window if one was detected
  const wx = win ? win.x : 0;
  const wy = win ? win.y : 0;

  for (const w of widgets) {
    const spec = widgetSpec(
      w.type,
      w.x - wx,
      w.y - wy,
      w.w,
      w.h,
      w.color,
      w.brightness,
    );
    if (spec.props.text && spec.props.text.includes("[text]") && w.text) {
      spec.props.text = w.text;
    }
    const id = "w_" + Math.random().toString(36).slice(2, 10);
    const widget = createWidget(spec.type, id, Math.round(spec.x), Math.round(spec.y), {
      w: Math.round(spec.w),
      h: Math.round(spec.h),
      ...spec.props,
    });
    page.widgets.push(widget);
  }

  return project;
}

/** Analyze an image file and return the CV result JSON. */
export async function analyzeImage(imagePath) {
  return new Promise((resolve, reject) => {
    if (!existsSync(imagePath)) {
      reject(new Error("Image not found: " + imagePath));
      return;
    }
    const py = spawn(PYTHON, [ANALYZE_PY, imagePath], { stdio: ["pipe", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    py.stdout.on("data", (d) => { stdout += d.toString(); });
    py.stderr.on("data", (d) => { stderr += d.toString(); });
    py.on("close", (code) => {
      if (code !== 0) {
        reject(new Error("Python analysis failed (code " + code + "): " + stderr));
        return;
      }
      try {
        resolve(JSON.parse(stdout));
      } catch (e) {
        reject(new Error("Invalid JSON from analyzer: " + stdout.slice(0, 200)));
      }
    });
  });
}

/** Analyze an image and return a Wicked project JSON. */
export async function importImageToProject(imagePath, projectName) {
  const result = await analyzeImage(imagePath);
  const project = analysisToProject(result, projectName);
  return { result, project };
}

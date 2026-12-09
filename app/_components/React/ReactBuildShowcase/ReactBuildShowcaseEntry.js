"use client";

import dynamic from "next/dynamic";

// Load the preview and its styles only when the React route mounts this entry.
export default dynamic(() => import("./ReactBuildShowcase"));

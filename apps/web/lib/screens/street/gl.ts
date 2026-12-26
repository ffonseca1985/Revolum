/*
 * The only door to three.js in the app: every file of the street imports from here, and nothing outside
 * lib/screens/street/** imports "three". The lint guard (RNF-18, ANIMATION_ENGINE_PACKAGES) still reports this
 * import on purpose: lifting it for this folder is the founder's call (docs/adr/arte-e-movimento.md, 23/12/2026).
 */
export * from "three";

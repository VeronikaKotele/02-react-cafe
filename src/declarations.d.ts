// declare module is an instruction to TS: 
// “Yes, this module exists, but there are 
// no types for it — accept it as is.” 
// After that, TypeScript will stop showing 
// the error — it “believes” that such a module exists.
declare module "modern-normalize";

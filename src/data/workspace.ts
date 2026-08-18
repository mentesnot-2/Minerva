import type { Workspace } from "../domain/workspace";

export const workspace: Workspace = {
  id:"workspace-minerva", name:"Minerva Research Studio", plan:"team", createdAt:"2026-01-10",
  memberIds:["person-amara","person-lina","person-noah","person-samir","person-maya"],
  preferences:{ theme:"light", density:"comfortable", weekStartsOn:1, reducedMotion:false, emailDigest:"daily" },
};

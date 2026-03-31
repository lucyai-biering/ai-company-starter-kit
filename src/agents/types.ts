// Agent configuration types

export interface AgentConfig {
  name: string;
  title: string;
  workspace: string;
  memory: MemoryConfig;
  loops: string[];
  skills: string[];
  tools?: {
    read?: boolean;
    write?: boolean;
    exec?: boolean;
    sessions_spawn?: boolean;
    web_search?: boolean;
  };
  systemPrompt?: string;
}

export interface MemoryConfig {
  type: 'para';
  graphDir: string;
  dailyDir: string;
  tacitDir: string;
}

export interface Skill {
  name: string;
  trigger: string;
  description: string;
  procedure: string[];
}

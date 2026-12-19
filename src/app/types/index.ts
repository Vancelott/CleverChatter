import { User as NextAuthUser } from "next-auth";

export interface RepoContent {
  data: {
    type: string;
    size: number;
    name: string;
    path: string;
    content: string;
    sha: string;
    url: string;
    git_url: string | null;
    html_url: string | null;
    download_url: string | null;
    _links: {
      git: string | null;
      html: string | null;
      self: string;
    };
  };
}

export interface ContentData {
  name: string;
  content: string;
}

export interface Repository {
  allow_forking: boolean;
  archive_url: string;
  archived: boolean;
  assignees_url: string;
  blobs_url: string;
  branches_url: string;
  clone_url: string;
  collaborators_url: string;
  comments_url: string;
  commits_url: string;
  compare_url: string;
  contents_url: string;
  contributors_url: string;
  created_at: string;
  default_branch: string;
  deployments_url: string;
  description: string | null;
  disabled: boolean;
  downloads_url: string;
  events_url: string;
  fork: boolean;
  forks: number;
  forks_count: number;
  forks_url: string;
  full_name: string;
  git_commits_url: string;
  git_refs_url: string;
  git_tags_url: string;
  git_url: string;
  has_discussions: boolean;
  has_downloads: boolean;
  has_issues: boolean;
  has_pages: boolean;
  has_projects: boolean;
  has_wiki: boolean;
  homepage: string | null;
  hooks_url: string;
  html_url: string;
  id: number;
  is_template: boolean;
  issue_comment_url: string;
  issue_events_url: string;
  issues_url: string;
  keys_url: string;
  labels_url: string;
  language: string;
  languages_url: string;
  license: null | string | any;
  merges_url: string;
  milestones_url: string;
  mirror_url: string | null;
  name: string;
  node_id: string;
  notifications_url: string;
  open_issues: number;
  open_issues_count: number;
  owner: {
    avatar_url: string;
    events_url: string;
    followers_url: string;
    following_url: string;
    gists_url: string;
    gravatar_id: string;
    html_url: string;
    id: number;
    login: string;
    node_id: string;
    organizations_url: string;
    received_events_url: string;
    repos_url: string;
    site_admin: boolean;
    starred_url: string;
    subscriptions_url: string;
    type: string;
    url: string;
  };
  private: boolean;
  pulls_url: string;
  pushed_at: string;
  releases_url: string;
  size: number;
  ssh_url: string;
  stargazers_count: number;
  stargazers_url: string;
  statuses_url: string;
  subscribers_url: string;
  subscription_url: string;
  svn_url: string;
  tags_url: string;
  teams_url: string;
  topics: string[];
  trees_url: string;
  updated_at: string;
  url: string;
  visibility: string;
  watchers: number;
  watchers_count: number;
  web_commit_signoff_required: boolean;
}

export interface MessagesData {
  id: string;
  messageId: string;
  messageContent: string;
  createdAt: Date;
}

export interface IMessages {
  ai: string;
  user: string;
  id: number;
}

export interface IChatComp {
  username: string;
  repos: Repository[];
  slug?: string;
  cache?: string;
  repoData?: string[];
  initialMessages?: IMessages[];
  pageData?: { totalMessages: number; pageSize: number; totalPages: number };
}

export interface ChatData {
  id: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
  published: boolean;
  title: string;
  cache: string;
  repository: string;
  userId: string;
}

export interface ISortedChats {
  label: "Today" | "Yesterday" | "Past week" | "Older";
  chats: ChatData[];
}

export interface User {
  id: string;
  email: string | null;
  emailVerified: Date | null;
  username: string | null;
  name: string | null;
  hashedPassword: string | null;
  createdAt: Date;
  updatedAt: Date;
  image: string | null;
  role: string;
}

export interface NextAuthUserWithStringId extends NextAuthUser {
  id: string;
}

type Parts = {
  text: string;
};

type Contents = {
  role: string;
  parts: Parts[];
};

export interface IPrompt {
  systemInstruction?: Contents;
  contents: Contents[];
  generationConfig: { maxOutputTokens: number };
}

export interface IUpdateChat {
  fields: Pick<ChatData, "slug"> &
    Partial<
      Omit<ChatData, "slug" | "id" | "userId" | "createdAt" | "updatedAt" | "repository">
    >;
}

export type ActionError = { error: string };
export type ServerActionResponse<T = {}> = ActionError | undefined | T;

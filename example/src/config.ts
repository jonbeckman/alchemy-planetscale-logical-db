import * as Arr from "effect/Array"
import * as Effect from "effect/Effect"
import * as Option from "effect/Option"
import * as Schema from "effect/Schema"

const projectPath = (path: string) => new URL(path, import.meta.url).pathname

export const DB_STACK_NAME = "SharedPostgres"

export const postgresCluster = {
  name: "side-projects-postgres",
  clusterSize: "PS_20",
  defaultBranch: "main",
  regionSlug: "us-east",
} as const

export const projects = {
  project_a: {
    slug: "project_a",
    resourcePrefix: "ProjectA",
    logicalDatabaseName: "project_a",
    migrationsDir: projectPath("../migrations/project_a"),
  },
  project_b: {
    slug: "project_b",
    resourcePrefix: "ProjectB",
    logicalDatabaseName: "project_b",
    migrationsDir: projectPath("../migrations/project_b"),
  },
} as const

export type ProjectSlug = keyof typeof projects

export type ProjectConfig = (typeof projects)[ProjectSlug]

const projectSlugList = ["project_a", "project_b"] as const satisfies readonly ProjectSlug[]

export function projectSlugs(): readonly ProjectSlug[] {
  return projectSlugList
}

class UnknownProjectSlug extends Schema.TaggedError<UnknownProjectSlug>()("UnknownProjectSlug", {
  message: Schema.String,
}) {}

export const getProject = Effect.fn("getProject")(function* (slug: string) {
  return yield* Arr.matchLeft(
    Option.toArray(Arr.findFirst(projectSlugList, (projectSlug) => projectSlug === slug)),
    {
      onEmpty: () =>
        Effect.fail(
          new UnknownProjectSlug({
            message: `Unknown APP_SLUG "${slug}". Expected one of: ${projectSlugs().join(", ")}.`,
          }),
        ),
      onNonEmpty: (projectSlug) => Effect.succeed(projects[projectSlug]),
    },
  )
})

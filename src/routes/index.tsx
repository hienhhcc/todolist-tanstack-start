import { Link, createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { ListTodoIcon, PlusIcon } from 'lucide-react'
import { db } from '../db'
import type { Todo } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

const getTodos = createServerFn({ method: 'GET' }).handler(async () => {
  return db.query.todos.findMany()
})

export const Route = createFileRoute('/')({
  component: App,
  loader: () => getTodos(),
})

function App() {
  const todos = Route.useLoaderData()

  const completedCount = todos.filter((todo) => todo.isComplete).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen container space-y-8">
      <div className="flex justify-between items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Todo List</h1>
          {totalCount > 0 && (
            <Badge variant="outline">
              {completedCount} of {totalCount} completed
            </Badge>
          )}
        </div>
        <div>
          <Button size="sm" asChild>
            <Link to="/todos/new">
              <PlusIcon className="size-4" />
              Add Todo
            </Link>
          </Button>
        </div>
      </div>

      <TodoListTable todos={todos} />
    </div>
  )
}

function TodoListTable({ todos }: { todos: Array<Todo> }) {
  if (todos.length === 0) {
    return (
      <Empty className="border border-dashed rounded-lg p-8">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ListTodoIcon />
          </EmptyMedia>
          <EmptyTitle>No todos found</EmptyTitle>
          <EmptyDescription>
            You don't have any todos yet. Create one to get started.
          </EmptyDescription>
          <EmptyContent>
            <Button size="sm" asChild>
              <Link to="/todos/new">
                <PlusIcon className="size-4" />
                Add Todo
              </Link>
            </Button>
          </EmptyContent>
        </EmptyHeader>
      </Empty>
    )
  }

  return null
}

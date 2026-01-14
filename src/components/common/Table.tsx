import { User } from '@/constants/user'

interface ResultsTableProps {
  users: User[]
}

export default function Table({ users }: ResultsTableProps) {
  return (
    <div className="mt-6 overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="h-[60vh] overflow-y-auto">
        <table className="w-full">
          <thead className="sticky top-0 z-2 bg-gray-100">
            <tr>
              <th className="text-text-secondary px-6 py-3 text-left text-sm font-medium tracking-wider">
                First Name
              </th>
              <th className="text-text-secondary px-6 py-3 text-left text-sm font-medium tracking-wider">
                Last Name
              </th>
              <th className="text-text-secondary px-6 py-3 text-left text-sm font-medium tracking-wider">
                Age
              </th>
              <th className="text-text-secondary px-6 py-3 text-left text-sm font-medium tracking-wider">
                Email
              </th>
              <th className="text-text-secondary px-6 py-3 text-left text-sm font-medium tracking-wider">
                Signup Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {users.map((user, index) => (
              <tr key={user.id} className="bg-white">
                <td className="text-text-primary px-6 py-4 text-sm font-medium whitespace-nowrap">
                  {user.firstName || '-'}
                </td>
                <td className="text-text-primary px-6 py-4 text-sm whitespace-nowrap">
                  {user.lastName || '-'}
                </td>
                <td className="text-text-primary px-6 py-4 text-sm whitespace-nowrap">
                  {user.age}
                </td>
                <td className="text-text-muted px-6 py-4 text-sm whitespace-nowrap">
                  {user.email || '-'}
                </td>
                <td className="text-text-muted px-6 py-4 text-sm whitespace-nowrap">
                  {user.signupDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

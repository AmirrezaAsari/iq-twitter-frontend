interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Profile: {username}</h1>
      <p>Profile content for @{username} will go here.</p>
    </div>
  );
}

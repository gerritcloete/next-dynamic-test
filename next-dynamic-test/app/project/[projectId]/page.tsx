interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function Page({ params }: PageProps) {
  const { projectId } = await params;
  return <p className="text-white bg-black">TESTIGGGG {projectId} Hi</p>;
}

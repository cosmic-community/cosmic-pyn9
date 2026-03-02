import type { TeamMember } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic'; // Changed: Import safe value extractor

export default function TeamSection({ members }: { members: TeamMember[] }) {
  if (!members || members.length === 0) {
    return null;
  }

  return (
    <section id="team" className="bg-gray-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Team</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Meet the people behind Cosmic
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            A talented team passionate about building great products.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => {
            const headshot = member.metadata?.headshot;
            // Changed: Use getMetafieldValue to safely extract strings
            const role = getMetafieldValue(member.metadata?.role) || 'Team Member';
            const bio = getMetafieldValue(member.metadata?.bio);
            const linkedinUrl = getMetafieldValue(member.metadata?.linkedin_url);
            return (
              <div
                key={member.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
                  {headshot?.imgix_url ? (
                    <img
                      src={`${headshot.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                      alt={member.title}
                      width={300}
                      height={300}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-6xl text-indigo-300">
                      👤
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{member.title}</h3>
                  <p className="mt-1 text-sm font-medium text-indigo-600">
                    {role}
                  </p>
                  {bio && (
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
                      {bio}
                    </p>
                  )}
                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-800"
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
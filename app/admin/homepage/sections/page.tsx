"use client"

import { Block, EditorHeader, LocalizedFields, useHomepageEditor } from "@/components/admin/homepage-editor-helpers"

export default function AdminHomepageSectionsPage() {
  const { form, setForm, save, saving, message, error } = useHomepageEditor()

  if (!form) {
    return <div className="max-w-6xl mx-auto h-40 rounded-2xl border border-gray-100 bg-white animate-pulse" />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <EditorHeader
        title="Other Home Sections"
        description="Services, projects, cities, branches, CTA, and FAQ section content."
        saving={saving}
        onSave={save}
      />

      {(message || error) && (
        <div className={`rounded-2xl border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-600" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
          {error || message}
        </div>
      )}

      <Block title="Services Section">
        <LocalizedFields label="Title" value={form.sections.services.title} onChange={(value) => setForm({ ...form, sections: { ...form.sections, services: { ...form.sections.services, title: value } } })} />
        <LocalizedFields label="Subtitle" value={form.sections.services.subtitle} onChange={(value) => setForm({ ...form, sections: { ...form.sections, services: { ...form.sections.services, subtitle: value } } })} textarea />
        <LocalizedFields label="Learn More" value={form.sections.services.learnMore} onChange={(value) => setForm({ ...form, sections: { ...form.sections, services: { ...form.sections.services, learnMore: value } } })} />
      </Block>

      <Block title="Projects Section">
        <LocalizedFields label="Title" value={form.sections.projects.title} onChange={(value) => setForm({ ...form, sections: { ...form.sections, projects: { ...form.sections.projects, title: value } } })} />
        <LocalizedFields label="Subtitle" value={form.sections.projects.subtitle} onChange={(value) => setForm({ ...form, sections: { ...form.sections, projects: { ...form.sections.projects, subtitle: value } } })} textarea />
        <LocalizedFields label="View Project" value={form.sections.projects.viewProject} onChange={(value) => setForm({ ...form, sections: { ...form.sections, projects: { ...form.sections.projects, viewProject: value } } })} />
        <LocalizedFields label="All Projects" value={form.sections.projects.allProjects} onChange={(value) => setForm({ ...form, sections: { ...form.sections, projects: { ...form.sections.projects, allProjects: value } } })} />
      </Block>

      <Block title="Cities Section">
        <LocalizedFields label="Title" value={form.sections.cities.title} onChange={(value) => setForm({ ...form, sections: { ...form.sections, cities: { ...form.sections.cities, title: value } } })} />
        <LocalizedFields label="Subtitle" value={form.sections.cities.subtitle} onChange={(value) => setForm({ ...form, sections: { ...form.sections, cities: { ...form.sections.cities, subtitle: value } } })} textarea />
        <LocalizedFields label="View City" value={form.sections.cities.viewCity} onChange={(value) => setForm({ ...form, sections: { ...form.sections, cities: { ...form.sections.cities, viewCity: value } } })} />
      </Block>

      <Block title="Branches Map Section">
        <LocalizedFields label="Title" value={form.sections.branches.title} onChange={(value) => setForm({ ...form, sections: { ...form.sections, branches: { ...form.sections.branches, title: value } } })} />
        <LocalizedFields label="Subtitle" value={form.sections.branches.subtitle} onChange={(value) => setForm({ ...form, sections: { ...form.sections, branches: { ...form.sections.branches, subtitle: value } } })} textarea />
        <LocalizedFields label="Map Hint" value={form.sections.branches.mapHint} onChange={(value) => setForm({ ...form, sections: { ...form.sections, branches: { ...form.sections.branches, mapHint: value } } })} textarea />
        <LocalizedFields label="Headquarters Badge" value={form.sections.branches.mainBadge} onChange={(value) => setForm({ ...form, sections: { ...form.sections, branches: { ...form.sections.branches, mainBadge: value } } })} />
        <LocalizedFields label="Branch Badge" value={form.sections.branches.branchBadge} onChange={(value) => setForm({ ...form, sections: { ...form.sections, branches: { ...form.sections.branches, branchBadge: value } } })} />
        <LocalizedFields label="Region Label" value={form.sections.branches.regionLabel} onChange={(value) => setForm({ ...form, sections: { ...form.sections, branches: { ...form.sections.branches, regionLabel: value } } })} />
        <LocalizedFields label="Hours Label" value={form.sections.branches.hoursLabel} onChange={(value) => setForm({ ...form, sections: { ...form.sections, branches: { ...form.sections.branches, hoursLabel: value } } })} />
        <LocalizedFields label="Open Map" value={form.sections.branches.openMap} onChange={(value) => setForm({ ...form, sections: { ...form.sections, branches: { ...form.sections.branches, openMap: value } } })} />
      </Block>

      <Block title="CTA Banner">
        <LocalizedFields label="Title" value={form.sections.cta.title} onChange={(value) => setForm({ ...form, sections: { ...form.sections, cta: { ...form.sections.cta, title: value } } })} />
        <LocalizedFields label="Subtitle" value={form.sections.cta.subtitle} onChange={(value) => setForm({ ...form, sections: { ...form.sections, cta: { ...form.sections.cta, subtitle: value } } })} textarea />
        <LocalizedFields label="Button" value={form.sections.cta.button} onChange={(value) => setForm({ ...form, sections: { ...form.sections, cta: { ...form.sections.cta, button: value } } })} />
      </Block>

      <Block title="FAQ Section">
        <LocalizedFields label="Title" value={form.sections.faq.title} onChange={(value) => setForm({ ...form, sections: { ...form.sections, faq: { ...form.sections.faq, title: value } } })} />
        <LocalizedFields label="Subtitle" value={form.sections.faq.subtitle} onChange={(value) => setForm({ ...form, sections: { ...form.sections, faq: { ...form.sections.faq, subtitle: value } } })} textarea />
        {form.sections.faq.items.map((item, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 p-5">
            <LocalizedFields
              label={`Question ${index + 1}`}
              value={item.question}
              onChange={(value) =>
                setForm({
                  ...form,
                  sections: {
                    ...form.sections,
                    faq: {
                      ...form.sections.faq,
                      items: form.sections.faq.items.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, question: value } : entry,
                      ),
                    },
                  },
                })
              }
            />
            <div className="mt-4">
              <LocalizedFields
                label={`Answer ${index + 1}`}
                value={item.answer}
                onChange={(value) =>
                  setForm({
                    ...form,
                    sections: {
                      ...form.sections,
                      faq: {
                        ...form.sections.faq,
                        items: form.sections.faq.items.map((entry, entryIndex) =>
                          entryIndex === index ? { ...entry, answer: value } : entry,
                        ),
                      },
                    },
                  })
                }
                textarea
              />
            </div>
          </div>
        ))}
      </Block>
    </div>
  )
}

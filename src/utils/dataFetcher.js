import Papa from 'papaparse'

const VALID_ASPIRATIONS = [
  'capable',
  'curiosity',
  'arguing',
  'voice',
  'messiness',
  'wonder',
  'questions'
]

export async function fetchSheetData(url) {
  try {
    // Convert regular Google Sheets URL to CSV export URL if needed
    let csvUrl = url
    if (url.includes('/edit')) {
      const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/)
      if (match) {
        csvUrl = `https://docs.google.com/spreadsheets/d/${match[1]}/export?format=csv`
      }
    }

    const response = await fetch(csvUrl)
    if (!response.ok) {
      throw new Error('Failed to fetch sheet data. Make sure the sheet is publicly accessible.')
    }

    const csvText = await response.text()
    const parsed = Papa.parse(csvText, { header: true, skipEmptyLines: true })

    if (parsed.errors.length > 0) {
      console.error('Parse errors:', parsed.errors)
    }

    // Process and validate data
    const teachers = []
    const aspirationCounts = {}

    VALID_ASPIRATIONS.forEach(asp => {
      aspirationCounts[asp] = 0
    })

    parsed.data.forEach((row, index) => {
      const teacher = {
        id: index,
        name: row.Name || 'Unknown',
        years: parseInt(row.Years) || 0,
        selections: [],
        hope: row.Hope || '',
        moment: row.Moment || ''
      }

      // Collect selections
      ;['Selection1', 'Selection2', 'Selection3'].forEach(key => {
        const selection = row[key]?.toLowerCase().trim()
        if (selection && VALID_ASPIRATIONS.includes(selection)) {
          teacher.selections.push(selection)
          aspirationCounts[selection]++
        }
      })

      if (teacher.name && teacher.selections.length > 0) {
        teachers.push(teacher)
      }
    })

    // Create aspiration nodes with counts
    const aspirations = VALID_ASPIRATIONS.map(name => ({
      name,
      count: aspirationCounts[name],
      label: name.charAt(0).toUpperCase() + name.slice(1)
    })).filter(asp => asp.count > 0)

    return {
      teachers,
      aspirations,
      totalTeachers: teachers.length
    }
  } catch (error) {
    console.error('Error fetching sheet data:', error)
    throw error
  }
}

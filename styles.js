import { StyleSheet } from 'react-native';

// arshadha - Added headerButtons style for button layout
export const styles = StyleSheet.create({

  header: {
    width:'100%',
    alignSelf:"stretch",
    backgroundColor: '#e8f5e3',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#d4edda',
    display:'flex',
    flexDirection:'column'
  },

  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2d6a4f',
  },

  iconButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d4edda',
    padding: 10,
    borderRadius: 8,
  },

  tierCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#d4edda',
    marginBottom: 20,
  },

  tierInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  tierLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  tierIcon: {
    fontSize: 36,
    marginRight: 12,
  },

  tierName: {
    fontSize: 16,
    fontWeight: '600',
  },

  tierLevel: {
    fontSize: 12,
    color: '#6b7280',
  },

  tierPoints: {
    alignItems: 'flex-end',
  },

  pointsNumber: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2d6a4f',
  },

  pointsLabel: {
    fontSize: 12,
    color: '#6b7280',
  },

  progressContainer: {
    marginTop: 12,
  },

  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#2d6a4f',
  },

  progressText: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 8,
  },

  maxLevel: {
    fontSize: 12,
    color: '#2d6a4f',
    textAlign: 'center',
    fontWeight: '600',
  },

  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    fontSize: 14,
    color: '#6b7280',
  },


  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  content: {
    flexDirection: 'row',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12, // replaces gap
  },

  icon: {
    fontSize: 28,
  },

  body: {
    flex: 1,
  },

  headerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d3e2d',
    flexShrink: 1,
  },

  points: {
    backgroundColor: '#d4edda',
    color: '#2d6a4f',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: '600',
  },

  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  category: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8, // replaces gap
  },

  date: {
    fontSize: 12,
    color: '#9ca3af',
  },

  actions: {
    flexDirection: 'row',
  },

  edit: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2d6a4f',
    marginRight: 16, // replaces gap
  },

  delete: {
    fontSize: 12,
    fontWeight: '600',
    color: '#dc2626',
  },

  // Add these to your StyleSheet.create in styles.js
  insightsContainer: {
    flex: 1,
    backgroundColor: '#f9fbf9',
  },
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  insightsBackBtn: {
    padding: 8,
    marginRight: 12,
  },
  insightsTitleText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d6a4f',
  },
  insightsScrollContent: {
    padding: 16,
  },
  insightsStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  insightsStatCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    elevation: 1,
  },
  insightsStatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  insightsStatLabel: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
  insightsStatValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  insightsBigCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'stretch',
  },
  insightsTierIconLarge: {
    fontSize: 60,
    textAlign: 'center',
    marginBottom: 10,
  },
  insightsTierNameLarge: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2d6a4f',
  },
  insightsTierSubtext: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 4,
  },
  insightsSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 16,
    marginLeft: 8,
  },
  insightsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  insightsTierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
  },
  insightsTierRowActive: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#dcfce7',
  },
  insightsTierRowEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  insightsTierRowName: {
    fontWeight: '600',
    color: '#1f2937',
  },
  insightsTierRowPoints: {
    fontSize: 12,
    color: '#6b7280',
  },
  insightsCurrentTag: {
    fontSize: 12,
    color: '#2d6a4f',
    fontWeight: 'bold',
    backgroundColor: '#dcfce7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  insightsProgressItem: {
    marginBottom: 16,
  },
  insightsProgressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  insightsProgressBarBg: {
    height: 10,
    backgroundColor: '#e5e7eb',
    borderRadius: 5,
    overflow: 'hidden',
  },
  insightsProgressBarFill: {
    height: '100%',
    backgroundColor: '#40916c',
  },

  //Add

  
  addContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  addHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  addBackBtn: {
    padding: 8,
    marginRight: 12,
  },
  addTitleText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d6a4f',
  },
  addScrollContent: {
    padding: 20,
  },
  addFormGroup: {
    marginBottom: 24,
  },
  addFormLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  addFormInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#1f2937',
    backgroundColor: '#fff',
  },
  addFormTextarea: {
    height: 100,
  },
  addCategoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  addCategoryOption: {
    width: '31%',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  addCategoryOptionSelected: {
    backgroundColor: '#dcfce7',
    borderColor: '#2d6a4f',
  },
  addCategoryEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  addCategoryName: {
    fontSize: 12,
    color: '#6b7280',
  },
  addCategoryNameSelected: {
    color: '#2d6a4f',
    fontWeight: 'bold',
  },
  addPointsInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    padding: 12,
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
  },
  addPointsInfoLabel: {
    color: '#2d6a4f',
    fontSize: 14,
  },
  addPointsInfoValue: {
    color: '#2d6a4f',
    fontWeight: 'bold',
    fontSize: 16,
  },
  addSaveButton: {
    backgroundColor: '#2d6a4f',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  addSaveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  //Edit

  // Edit Screen Styles
  editContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  editHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  editBackBtn: {
    padding: 8,
    marginRight: 12,
  },
  editTitleText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d6a4f',
  },
  editScrollContent: {
    padding: 20,
  },
  editFormGroup: {
    marginBottom: 20,
  },
  editFormLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  editFormInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  editFormTextarea: {
    height: 80,
  },
  editCategoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  editCategoryOption: {
    width: '31%',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  editCategoryOptionSelected: {
    backgroundColor: '#dcfce7',
    borderColor: '#2d6a4f',
  },
  editCategoryEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  editCategoryName: {
    fontSize: 11,
    color: '#6b7280',
  },
  editCategoryNameSelected: {
    color: '#2d6a4f',
    fontWeight: 'bold',
  },
  editPointsInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
    marginTop: 8,
  },
  editPointsInfoLabel: {
    color: '#2d6a4f',
    fontSize: 13,
  },
  editPointsInfoValue: {
    color: '#2d6a4f',
    fontWeight: 'bold',
  },
  editDateDisplay: {
    padding: 12,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
  },
  editDateText: {
    color: '#4b5563',
    fontSize: 14,
  },
  editFooter: {
    marginTop: 10,
    gap: 12, // React Native supports gap in newer versions!
  },
  editSaveButton: {
    backgroundColor: '#2d6a4f',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  editSaveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  editDeleteButton: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#dc2626',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editDeleteButtonText: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
});

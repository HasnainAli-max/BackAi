import User from '../model/User.js';
import Course from '../model/Course.js';
// 0
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().populate('courses');
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
};




// 1
export const getTeamMemberStatistics = async (req, res) => {
  try {
    const users = await User.find().populate('courses');

    let startedCount = 0;
    let completedCount = 0;
    let totalCourses = 0;

    users.forEach(user => {
      user.courses.forEach(course => {
        if (course.teamMemberStatistics?.type === 'Started') {
          startedCount++;
        } else if (course.teamMemberStatistics?.type === 'Completed') {
          completedCount++;
        }
        totalCourses++;
      });
    });

    const startedPercentage = totalCourses > 0 ? ((startedCount / totalCourses) * 100).toFixed(2) : 0;
    const completedPercentage = totalCourses > 0 ? ((completedCount / totalCourses) * 100).toFixed(2) : 0;

    res.status(200).json({
      totalCourses,
      started: startedCount,
      completed: completedCount,
      startedPercentage: Number(startedPercentage),
      completedPercentage: Number(completedPercentage)
    });
  } catch (error) {
    console.error('Error calculating team member stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



// 2
export const getQuizPassFailStats = async (req, res) => {
  try {
    const users = await User.find().populate('courses');

    let passCount = 0;
    let failCount = 0;
    let totalCourses = 0;

    users.forEach(user => {
      user.courses.forEach(course => {
        if (course.averageQuizPassFailRate === 'Pass') {
          passCount++;
        } else if (course.averageQuizPassFailRate === 'Fail') {
          failCount++;
        }
        totalCourses++;
      });
    });

    const passPercentage = totalCourses > 0 ? ((passCount / totalCourses) * 100).toFixed(2) : 0;
    const failPercentage = totalCourses > 0 ? ((failCount / totalCourses) * 100).toFixed(2) : 0;

    res.status(200).json({
      totalCourses,
      pass: passCount,
      fail: failCount,
      passPercentage: Number(passPercentage),
      failPercentage: Number(failPercentage)
    });
  } catch (error) {
    console.error('Error calculating quiz stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



// 3
export const getLearnerStats = async (req, res) => {
  try {
    const users = await User.find().populate('courses');

    let activeCount = 0;
    let inactiveCount = 0;
    let totalCourses = 0;

    users.forEach(user => {
      user.courses.forEach(course => {
        if (course.learner === 'Active Learner') {
          activeCount++;
        } else if (course.learner === 'Inactive Learner') {
          inactiveCount++;
        }
        totalCourses++;
      });
    });

    const activePercentage = totalCourses > 0 ? ((activeCount / totalCourses) * 100).toFixed(2) : 0;
    const inactivePercentage = totalCourses > 0 ? ((inactiveCount / totalCourses) * 100).toFixed(2) : 0;

    res.status(200).json({
      totalCourses,
      activeLearners: activeCount,
      inactiveLearners: inactiveCount,
      activePercentage: Number(activePercentage),
      inactivePercentage: Number(inactivePercentage)
    });
  } catch (error) {
    console.error('Error calculating learner stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 4
export const getAverageCompletedCoursesStats = async (req, res) => {
  try {
    const users = await User.find().populate('courses');

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    // Initialize counters
    const stats = {};
    days.forEach(day => {
      stats[day] = {
        totalContentCompleted: 0,
        totalProgress: 0,
        count: 0
      };
    });

    users.forEach(user => {
      user.courses.forEach(course => {
        course.averageCompletedCourses?.forEach(entry => {
          if (stats[entry.day]) {
            stats[entry.day].totalContentCompleted += entry.courseContentCompleted || 0;
            stats[entry.day].totalProgress += entry.progressOverTime || 0;
            stats[entry.day].count += 1;
          }
        });
      });
    });

    // Format the result with averages
    const result = {};
    days.forEach(day => {
      const { totalContentCompleted, totalProgress, count } = stats[day];
      result[day] = {
        averageCourseContentCompleted: count > 0 ? +(totalContentCompleted / count).toFixed(2) : 0,
        averageProgressOverTime: count > 0 ? +(totalProgress / count).toFixed(2) : 0
      };
    });

    res.status(200).json(result);
  } catch (error) {
    console.error('Error calculating average completed course stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


// 5
export const getTimeFrequencyFocusStats = async (req, res) => {
  try {
    const users = await User.find().populate('courses');

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    // Initialize accumulator
    const stats = {};
    days.forEach(day => {
      stats[day] = {
        totalLearner: 0,
        totalTeam: 0,
        totalBoth: 0,
        count: 0
      };
    });

    users.forEach(user => {
      user.courses.forEach(course => {
        course.timeFrequencyFocus?.forEach(entry => {
          if (stats[entry.day]) {
            stats[entry.day].totalLearner += entry.showPerLearner || 0;
            stats[entry.day].totalTeam += entry.showPerTeam || 0;
            stats[entry.day].totalBoth += entry.showBoth || 0;
            stats[entry.day].count += 1;
          }
        });
      });
    });

    // Format final output
    const result = {};
    days.forEach(day => {
      const { totalLearner, totalTeam, totalBoth, count } = stats[day];
      result[day] = {
        averageShowPerLearner: count > 0 ? +(totalLearner / count).toFixed(2) : 0,
        averageShowPerTeam: count > 0 ? +(totalTeam / count).toFixed(2) : 0,
        averageShowBoth: count > 0 ? +(totalBoth / count).toFixed(2) : 0
      };
    });

    res.status(200).json(result);
  } catch (error) {
    console.error('Error calculating timeFrequencyFocus stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};












// 6
export const getTeamMembersCompletedStats = async (req, res) => {
  try {
    const users = await User.find().populate('courses');

    let completedByTeam = 0;
    let incompletedByTeam = 0;

    users.forEach(user => {
      user.courses.forEach(course => {
        const rate = course.teamMembersCompleted?.completionRate ?? null;
        if (rate !== null) {
          if (rate >= 50) {
            completedByTeam++;
          } else {
            incompletedByTeam++;
          }
        }
      });
    });

    const totalCourses = completedByTeam + incompletedByTeam;

    const completedPercentage = totalCourses > 0
      ? ((completedByTeam / totalCourses) * 100).toFixed(2)
      : 0;

    const incompletedPercentage = totalCourses > 0
      ? ((incompletedByTeam / totalCourses) * 100).toFixed(2)
      : 0;

    res.status(200).json({
      totalCourses,
      completedByTeam,
      incompletedByTeam,
      completedPercentage: Number(completedPercentage),
      incompletedPercentage: Number(incompletedPercentage)
    });
  } catch (error) {
    console.error('Error calculating teamMembersCompleted stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 7

export const getCompletionPercentageStats = async (req, res) => {
  try {
    const users = await User.find().populate('courses');

    let totalCourses = 0;
    let totalCompletion = 0;

    users.forEach(user => {
      user.courses.forEach(course => {
        const percentage = course.completionPercentage ?? null;
        if (percentage !== null) {
          totalCompletion += percentage;
          totalCourses++;
        }
      });
    });

    const averageCompletionPercentage =
      totalCourses > 0 ? +(totalCompletion / totalCourses).toFixed(2) : 0;

    res.status(200).json({
      totalCourses,
      averageCompletionPercentage
    });
  } catch (error) {
    console.error('Error calculating completionPercentage stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 8

export const getAverageQuizScoreStats = async (req, res) => {
  try {
    const users = await User.find().populate('courses');

    let totalCourses = 0;
    let totalScore = 0;

    users.forEach(user => {
      user.courses.forEach(course => {
        const score = course.averageQuizScore ?? null;
        if (score !== null) {
          totalScore += score;
          totalCourses++;
        }
      });
    });

    const averageOutOf100 = totalCourses > 0 ? +(totalScore / totalCourses).toFixed(2) : 0;
    const averageOutOf10 = +(averageOutOf100 / 10).toFixed(2);

    res.status(200).json({
      totalCourses,
      averageScoreOutOf100: averageOutOf100,
      averageScoreOutOf10: averageOutOf10
    });
  } catch (error) {
    console.error('Error calculating averageQuizScore stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};




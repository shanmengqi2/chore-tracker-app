import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CreateTask from './CreateTask';
import TaskList from './TaskList';
import FamilyManagement from './FamilyManagement';

const Tab = createBottomTabNavigator();

const MainNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="CreateTask"
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tab.Screen
        name="TaskList"
        component={TaskList}
        options={{
          title: '任务列表',
          tabBarLabel: '任务',
        }}
      />
      <Tab.Screen
        name="CreateTask"
        component={CreateTask}
        options={{
          title: '创建任务',
          tabBarLabel: '创建',
        }}
      />
      <Tab.Screen
        name="FamilyManagement"
        component={FamilyManagement}
        options={{
          title: '家庭管理',
          tabBarLabel: '家庭',
        }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
